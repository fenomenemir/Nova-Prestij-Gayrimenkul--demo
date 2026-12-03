@echo off
echo ===================================================
echo   NOVA PRESTİJ GAYRİMENKUL - BAŞLATMA SİHİRBAZI
echo ===================================================
echo.

echo [1/4] Bağımlılıklar kontrol ediliyor...
call npm install

echo.
echo [2/4] Veritabanı ve ortam hazırlanıyor...
if not exist .env (
    echo GEMINI_API_KEY=your_api_key_here > .env
    echo APP_URL=http://localhost:3000 >> .env
    echo .env dosyası oluşturuldu. Lütfen API anahtarınızı ekleyin.
)

echo.
echo [3/4] Uygulama derleniyor...
call npm run build

echo.
echo [4/4] Sunucu başlatılıyor...
echo Uygulama http://localhost:3000 adresinde açılacak.
start http://localhost:3000
npm run dev

pause
