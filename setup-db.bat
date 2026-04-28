@echo off
REM Script de Setup do Supabase para Windows
REM Execute: setup-db.bat

echo.
echo 🚀 SETUP AUTOMATICO DO SUPABASE
echo.

REM 1. Extrair Project ID do .env
for /f "tokens=2 delims==" %%a in ('findstr VITE_SUPABASE_PROJECT_ID .env') do set PROJECT_ID=%%~a

echo 📌 Projeto Detectado: %PROJECT_ID%
echo.

REM 2. Abrir Supabase Dashboard
echo 📂 Abrindo Supabase Dashboard...
echo.

set URL=https://supabase.com/dashboard/project/%PROJECT_ID%/sql/new
echo 🔗 URL: %URL%
echo.

start %URL%

REM 3. Mostrar instruções
echo 📋 INSTRUÇÕES:
echo.
echo 1. Dashboard deve abrir em breve
echo 2. Clique em "New query" ^(canto superior direito^)
echo 3. Abra o arquivo: supabase/SETUP_SIMPLES.sql
echo 4. Copie TODO o conteúdo ^(Ctrl+A, Ctrl+C^)
echo 5. Cole no Supabase ^(Ctrl+V^)
echo 6. Clique em "Run" ou pressione Ctrl+Enter
echo 7. Aguarde ver mensagens ✅
echo 8. Limpe cache: Ctrl+Shift+R
echo 9. Execute: npm run dev
echo.
echo 💪 Você consegue!
echo.
pause
