@echo off
chcp 65001 >nul
title MedReg Atlas 全球醫材法規範本中心
cd /d "%~dp0"

if not exist "node_modules" (
  echo [1/2] 正在安裝必要套件，請稍候...
  call npm.cmd install
  if errorlevel 1 (
    echo 套件安裝失敗，請確認已安裝 Node.js。
    pause
    exit /b 1
  )
)

echo [2/2] 正在啟動本地網站伺服器...
start "" cmd /c "timeout /t 2 /nobreak >nul & start http://127.0.0.1:5173"
call npm.cmd run dev

if errorlevel 1 (
  echo.
  echo 網站啟動發生錯誤，請截圖或複製上方訊息以利排查。
  pause
)
