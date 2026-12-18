param(
  [ValidateSet('blue', 'green')]
  [string]$TargetColor
)

$ErrorActionPreference = 'Stop'
$NginxContainer = if ($env:NGINX_CONTAINER) { $env:NGINX_CONTAINER } else { 'demandflow-prod-nginx' }

docker exec $NginxContainer grep -q 'web-blue' /etc/nginx/conf.d/active-upstream.conf 2>$null
$activeColor = if ($LASTEXITCODE -eq 0) { 'blue' } else { 'green' }

if (-not $TargetColor) {
  $TargetColor = if ($activeColor -eq 'blue') { 'green' } else { 'blue' }
}

Write-Output "[rollback] Active: $activeColor -> Restoring Nginx to: $TargetColor"
$apiRes = docker exec $NginxContainer wget -q -O - "http://api-${TargetColor}:4000/api/v1/health/ready"
$webRes = docker exec $NginxContainer wget -q -O - "http://web-${TargetColor}:3000/api/health"
if ($apiRes -notmatch '"status":"ok"' -or $webRes -notmatch '"status":"ok"') {
  throw "Rollback target '$TargetColor' is not healthy."
}

docker exec $NginxContainer sh -c "cp /etc/nginx/upstreams/upstream-${TargetColor}.conf /etc/nginx/conf.d/active-upstream.conf && nginx -t && nginx -s reload"
if ($LASTEXITCODE -ne 0) { throw 'Nginx reload failed during rollback.' }

$publicReady = Invoke-RestMethod -Uri 'http://127.0.0.1/api/v1/health/ready'
Write-Output "[rollback] SUCCESS: Active color is now $($publicReady.data.deployColor) (version $($publicReady.data.version))."
