@echo off
chcp 65001 >nul
where node >nul 2>&1 || (
  echo [未检测到 Node.js] 请先安装 Node.js 24 LTS：https://nodejs.org/
  echo 安装完成后重开终端，再重新双击本文件。
  if "%NO_PAUSE%"=="" pause
  exit /b 1
)
node "%~dp0软件\setup-ai.cjs" %*
set "EXIT_CODE=%ERRORLEVEL%"
if not "%EXIT_CODE%"=="0" (
  echo.
  echo 配置未完全完成，请查看上方提示。
)
echo.
if "%NO_PAUSE%"=="" pause
exit /b %EXIT_CODE%
