#!/bin/bash

# ============================================================
# JE-P3 BUILD SCRIPT - Export Next.js ke Static HTML
# ============================================================
# Cara pakai:
# 1. Masuk ke folder project: cd /home/z/my-project
# 2. Jalankan: bash build-static.sh
# 3. Hasil ada di folder: out/
# ============================================================

echo "========================================"
echo "🚀 JE-P3 BUILD STATIC EXPORT"
echo "========================================"
echo ""

# Cek apakah sudah install dependencies
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    bun install
fi

echo "🔨 Building Next.js untuk static export..."
echo ""

# Build Next.js
bun run build

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ BUILD BERHASIL!"
    echo ""
    echo "📁 Folder output: out/"
    echo ""
    echo "📋 Langkah selanjutnya:"
    echo "   1. Upload semua file dari folder 'out/' ke shared hosting (public_html/)"
    echo "   2. Upload file PHP dari folder 'deploy-files/' ke shared hosting"
    echo "   3. Setup database sesuai panduan di PANDUAN-Lengkap-Deploy.md"
    echo ""
    echo "========================================"
else
    echo ""
    echo "❌ BUILD GAGAL!"
    echo "Cek error di atas dan perbaiki"
    echo ""
fi
