#!/bin/bash
# 极简严明・求职避坑指南 - 一键安装/更新脚本

set -e

echo "=========================================="
echo "极简严明・求职避坑指南 - 环境初始化"
echo "=========================================="
echo ""

# 检查 Python
if command -v python3 &> /dev/null; then
    PYTHON=python3
elif command -v python &> /dev/null; then
    PYTHON=python
else
    echo "❌ 未找到 Python，请先安装 Python 3.8+"
    exit 1
fi
echo "✅ Python: $($PYTHON --version)"

# 安装依赖
echo ""
echo "📦 安装 Python 依赖..."
$PYTHON -m pip install fpdf2 requests beautifulsoup4 lxml --quiet --upgrade
echo "✅ 依赖安装完成"

# 创建目录
mkdir -p data data/manual

# 生成 PDF
echo ""
echo "📄 生成 PDF..."
$PYTHON pdf/generate_pdf.py

echo ""
echo "=========================================="
echo "✅ 初始化完成！"
echo "=========================================="
echo ""
echo "📄 PDF 文件：$(pwd)/极简严明-求职避坑指南.pdf"
echo ""
echo "后续操作："
echo "  1. 采集最新案例：cd crawler && $PYTHON platforms.py"
echo "  2. 更新内容后重新生成 PDF：$PYTHON pdf/generate_pdf.py"
echo ""
