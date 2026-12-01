@echo off
chcp 65001 >nul
where node >nul 2>&1 || (echo 请先安装 Node.js 24，再打开本文件。 & pause & exit /b 1)
node "%~dp0打开画布.cjs" --example %*
if errorlevel 1 pause
