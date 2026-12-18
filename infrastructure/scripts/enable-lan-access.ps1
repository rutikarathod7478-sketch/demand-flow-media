# Run in an elevated (Administrator) PowerShell terminal to allow inbound
# connections on TCP ports 3000 and 4000 from devices on your local Wi-Fi or
# wired LAN subnet (LocalSubnet only).

$ErrorActionPreference = 'Stop'

$ruleName = 'DemandFlow-LAN-Dev'
$existing = Get-NetFirewallRule -DisplayName $ruleName -ErrorAction SilentlyContinue
if ($existing) {
  Remove-NetFirewallRule -DisplayName $ruleName
}

New-NetFirewallRule `
  -DisplayName $ruleName `
  -Direction Inbound `
  -Protocol TCP `
  -LocalPort 3000, 4000 `
  -RemoteAddress LocalSubnet `
  -Profile Any `
  -Action Allow

Write-Host 'Enabled DemandFlow-LAN-Dev inbound firewall rule for ports 3000 and 4000 on LocalSubnet.' -ForegroundColor Green
Get-NetIPAddress -AddressFamily IPv4 |
  Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' } |
  ForEach-Object { Write-Host ("Share URL: http://{0}:3000 ({1})" -f $_.IPAddress, $_.InterfaceAlias) -ForegroundColor Cyan }
