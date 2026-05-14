# Démarre un serveur HTTP local pour l'application web INFOSECURE+
# Usage : Exécutez ce fichier depuis PowerShell

Set-Location -Path $PSScriptRoot

$port = 8000
$serverArgs = "-m http.server $port"

Write-Host "Démarrage du serveur HTTP sur http://localhost:$port ..." -ForegroundColor Cyan
Start-Process -FilePath python -ArgumentList $serverArgs -WindowStyle Hidden
Start-Sleep -Seconds 1
Start-Process "http://localhost:$port"
Write-Host "Le navigateur a été ouvert. Fermez le serveur depuis le Gestionnaire des tâches si nécessaire." -ForegroundColor Green
