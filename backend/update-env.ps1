# Script to update .env file with your database credentials
# Run this script and follow the prompts, or edit the .env file directly

Write-Host "================================================"
Write-Host "Database Configuration Setup"
Write-Host "================================================"
Write-Host ""

# Get database credentials from user
$DB_NAME = Read-Host "Enter your database name"
$DB_USER = Read-Host "Enter your PostgreSQL username"
$DB_PASSWORD = Read-Host "Enter your PostgreSQL password" -AsSecureString
$DB_PASSWORD_PLAIN = [Runtime.InteropServices.Marshal]::PtrToStringAuto(
    [Runtime.InteropServices.Marshal]::SecureStringToBSTR($DB_PASSWORD)
)
$DB_HOST = Read-Host "Enter database host (default: localhost)" 
if ([string]::IsNullOrWhiteSpace($DB_HOST)) { $DB_HOST = "localhost" }

$DB_PORT = Read-Host "Enter database port (default: 5432)"
if ([string]::IsNullOrWhiteSpace($DB_PORT)) { $DB_PORT = "5432" }

$JWT_SECRET = Read-Host "Enter JWT secret key (or press Enter to generate one)"
if ([string]::IsNullOrWhiteSpace($JWT_SECRET)) {
    $JWT_SECRET = -join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | ForEach-Object {[char]$_})
    Write-Host "Generated JWT_SECRET: $JWT_SECRET"
}

$PORT = Read-Host "Enter server port (default: 5000)"
if ([string]::IsNullOrWhiteSpace($PORT)) { $PORT = "5000" }

# Create .env file content
$envContent = @"
# Database Configuration
DB_NAME=$DB_NAME
DB_USER=$DB_USER
DB_PASSWORD=$DB_PASSWORD_PLAIN
DB_HOST=$DB_HOST
DB_PORT=$DB_PORT

# JWT Secret Key
JWT_SECRET=$JWT_SECRET

# Server Port
PORT=$PORT
"@

# Write to .env file
$envContent | Out-File -FilePath ".env" -Encoding utf8 -NoNewline

Write-Host ""
Write-Host "================================================"
Write-Host ".env file has been updated successfully!"
Write-Host "================================================"
Write-Host ""
Write-Host "You can now start your server with: npm start"

