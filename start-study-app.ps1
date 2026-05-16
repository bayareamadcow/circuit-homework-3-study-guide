$port = 4174
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "Starting Circuit Homework 3 Study Studio at http://127.0.0.1:$port"
Write-Host "Press Ctrl+C in this window when you want to stop the server."

Set-Location $root
py -m http.server $port
