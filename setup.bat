@echo off
chcp 65001 >nul
title 极简严明・求职避坑指南 - 初始化

echo ==========================================
echo 极简严明・求职避坑指南 - 环境初始化
echo ==========================================
echo.

REM 检查 Python
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 未找到 Python，请先安装 Python 3.8+
    pause
    exit /b 1
)
echo ✅ Python:
python --version

REM 安装依赖
echo.
echo 📦 安装 Python 依赖...
python -m pip install fpdf2 requests beautifulsoup4 lxml --quiet --upgrade
echo ✅ 依赖安装完成

REM 创建目录
if not exist data mkdir data
if not exist data\manual mkdir data\manual

REM 生成 PDF
echo.
echo 📄 生成 PDF...
python pdf\generate_pdf.py

echo.
echo ==========================================
echo ✅ 初始化完成！
echo ==========================================
echo.
echo 📄 PDF 文件：%CD%\极简严明-求职避坑指南.pdf
echo.
echo 后续操作：
echo   1. 采集最新案例：cd crawler ^&^& python platforms.py
echo   2. 更新内容后重新生成 PDF：python pdf\generate_pdf.py
echo.
pause
