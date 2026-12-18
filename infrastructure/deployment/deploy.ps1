param(
  [Parameter(Mandatory = $true)]
  [string]$AppVersion,
  [switch]$AllowBreakingDdl
)

$ErrorActionPreference = 'Stop'
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RootDir = (Resolve-Path (Join-Path $ScriptDir '..\..')).Path
$NginxContainer = if ($env:NGINX_CONTAINER) { $env:NGINX_CONTAINER } else { 'demandflow-prod-nginx' }

$LogDir = Join-Path $RootDir 'logs\deployments'
New-Item -ItemType Directory -Force -Path $LogDir | Out-Null
$Timestamp = (Get-Date).ToUniversalTime().ToString('yyyyMMddTHHmmssZ')
$LogFile = Join-Path $LogDir "deploy-$AppVersion-$Timestamp.log"

Start-Transcript -Path $LogFile -Append | Out-Null
$TrafficSwitched = $false
$PreviousColor = 'blue'
$TargetColor = 'green'

try {
  $EnvFile = Join-Path $RootDir '.env'
  if (-not (Test-Path $EnvFile)) {
    throw ".env file not found at $EnvFile"
  }

  Get-Content $EnvFile | ForEach-Object {
    if ($_ -match '^\s*([^#][^=]+)=(.*)$') {
      [Environment]::SetEnvironmentVariable($Matches[1].Trim(), $Matches[2].Trim(), 'Process')
    }
  }

  $env:APP_VERSION = $AppVersion

  $activeCheck = docker exec $NginxContainer grep -q 'web-blue' /etc/nginx/conf.d/active-upstream.conf 2>$null
  if ($LASTEXITCODE -eq 0) {
    $PreviousColor = 'blue'
    $TargetColor = 'green'
  } else {
    $PreviousColor = 'green'
    $TargetColor = 'blue'
  }

  Write-Output "[deploy] Active color: $PreviousColor | Target inactive color: $TargetColor | Version: $AppVersion"

  Write-Output '[deploy] Step 1/7: Checking SQL migration compatibility...'
  $safetyScript = Join-Path $RootDir 'infrastructure\scripts\check-migration-safety.mjs'
  if ($AllowBreakingDdl) {
    node $safetyScript --allow-breaking
  } else {
    node $safetyScript
  }
  if ($LASTEXITCODE -ne 0) { throw 'Migration safety check failed.' }

  Write-Output "[deploy] Step 2/7: Building images for $AppVersion..."
  $env:DEPLOY_COLOR = $TargetColor
  docker-compose -p "demandflow-$TargetColor" -f (Join-Path $RootDir 'docker-compose.app.yml') build
  if ($LASTEXITCODE -ne 0) { throw 'Docker image build failed.' }

  Write-Output '[deploy] Step 3/7: Applying SQL migrations via demandflow_migrator...'
  docker-compose -p demandflow-migrate -f (Join-Path $RootDir 'docker-compose.migrate.yml') run --rm migrator
  if ($LASTEXITCODE -ne 0) { throw 'SQL migration failed.' }

  Write-Output "[deploy] Step 4/7: Starting inactive $TargetColor stack..."
  docker-compose -p "demandflow-$TargetColor" -f (Join-Path $RootDir 'docker-compose.app.yml') up -d --no-deps
  if ($LASTEXITCODE -ne 0) { throw "Failed to start $TargetColor stack." }

  Write-Output "[deploy] Step 5/7: Waiting for $TargetColor health checks..."
  $healthy = $false
  for ($i = 1; $i -le 30; $i++) {
    $apiRes = docker exec $NginxContainer wget -q -O - "http://api-${TargetColor}:4000/api/v1/health/ready" 2>$null
    $webRes = docker exec $NginxContainer wget -q -O - "http://web-${TargetColor}:3000/api/health" 2>$null
    if ($apiRes -match '"status":"ok"' -and $webRes -match '"status":"ok"') {
      $healthy = $true
      break
    }
    Start-Sleep -Seconds 2
  }
  if (-not $healthy) { throw "$TargetColor failed health checks." }

  Write-Output "[deploy] Step 6/7: Running internal smoke checks on $TargetColor..."
  $pingRes = docker exec $NginxContainer wget -q -O - "http://api-${TargetColor}:4000/api/v1/health/ping?echo=smoke-$TargetColor"
  if ($pingRes -notmatch "smoke-$TargetColor") { throw 'Internal SQL ping smoke check failed.' }

  Write-Output "[deploy] Step 7/7: Switching Nginx upstream to $TargetColor..."
  docker exec $NginxContainer sh -c "cp /etc/nginx/upstreams/upstream-${TargetColor}.conf /etc/nginx/conf.d/active-upstream.conf && nginx -t && nginx -s reload"
  if ($LASTEXITCODE -ne 0) { throw 'Nginx reload failed.' }
  $TrafficSwitched = $true

  $publicReady = Invoke-RestMethod -Uri 'http://127.0.0.1/api/v1/health/ready'
  if (-not $publicReady.success -or $publicReady.data.version -ne $AppVersion) {
    throw "Public ingress version verification failed (expected $AppVersion)."
  }

  Write-Output "[deploy] SUCCESS: Version $AppVersion is LIVE on $TargetColor. Previous stack '$PreviousColor' preserved for rollback."
} catch {
  Write-Error "[deploy] FAILURE: $_"
  if ($TrafficSwitched) {
    Write-Output "[deploy] Reverting Nginx back to $PreviousColor..."
    docker exec $NginxContainer sh -c "cp /etc/nginx/upstreams/upstream-${PreviousColor}.conf /etc/nginx/conf.d/active-upstream.conf && nginx -t && nginx -s reload" | Out-Null
  }
  $env:DEPLOY_COLOR = $TargetColor
  docker-compose -p "demandflow-$TargetColor" -f (Join-Path $RootDir 'docker-compose.app.yml') stop | Out-Null
  exit 1
} finally {
  Stop-Transcript | Out-Null
}
