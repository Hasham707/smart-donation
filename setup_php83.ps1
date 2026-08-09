$url = "https://windows.php.net/downloads/releases/archives/php-8.3.10-Win32-vs16-x64.zip"
$zipPath = "$pwd\php83.zip"
$destPath = "C:\xampp\php83"

if (!(Test-Path $destPath)) {
    New-Item -ItemType Directory -Force -Path $destPath | Out-Null
}

Write-Host "Downloading PHP 8.3.10..."
try {
    Invoke-WebRequest -Uri $url -OutFile $zipPath -ErrorAction Stop
} catch {
    $urlRelease = "https://windows.php.net/downloads/releases/php-8.3.10-Win32-vs16-x64.zip"
    Write-Host "Archive URL failed, trying release URL: $urlRelease"
    try {
        Invoke-WebRequest -Uri $urlRelease -OutFile $zipPath -ErrorAction Stop
    } catch {
        # Fallback to PHP 8.3.11 just in case
        $urlBackup = "https://windows.php.net/downloads/releases/php-8.3.11-Win32-vs16-x64.zip"
        Write-Host "Trying PHP 8.3.11 backup URL..."
        Invoke-WebRequest -Uri $urlBackup -OutFile $zipPath -ErrorAction Stop
    }
}

Write-Host "Extracting PHP 8.3.10..."
Expand-Archive -Path $zipPath -DestinationPath $destPath -Force

Write-Host "Configuring php.ini..."
Copy-Item "$destPath\php.ini-development" "$destPath\php.ini" -Force

# Edit php.ini to enable extensions and set directories
$ini = Get-Content "$destPath\php.ini"
$ini = $ini -replace ';extension_dir = "ext"', 'extension_dir = "ext"'
$ini = $ini -replace ';extension=curl', 'extension=curl'
$ini = $ini -replace ';extension=fileinfo', 'extension=fileinfo'
$ini = $ini -replace ';extension=gd', 'extension=gd'
$ini = $ini -replace ';extension=mbstring', 'extension=mbstring'
$ini = $ini -replace ';extension=openssl', 'extension=openssl'
$ini = $ini -replace ';extension=pdo_mysql', 'extension=pdo_mysql'
$ini = $ini -replace ';extension=zip', 'extension=zip'
$ini = $ini -replace ';date.timezone =', 'date.timezone = UTC'
Set-Content "$destPath\php.ini" -Value $ini

Remove-Item $zipPath -Force
Write-Host "PHP 8.3.10 Setup Completed Successfully!"
