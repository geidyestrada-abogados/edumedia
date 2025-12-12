@echo off
title EduMedia - Plataforma Multimedia Educativa
color 0A

echo ========================================
echo   EduMedia - Plataforma Educativa
echo ========================================
echo.
echo Iniciando servidor de desarrollo...
echo.

cd /d "%~dp0"
npm run dev

pause
