#!/bin/bash
# ============================================
# Script para debugar erro de tabelas
# ============================================
# Execute isto NO TERMINAL do projeto:
# bash supabase/debug.sh

echo "🔍 Verificando erro de tabelas..."
echo ""
echo "1. Verificando arquivo .env:"
grep VITE_SUPABASE .env
echo ""
echo "2. Arquivos SQL disponíveis:"
ls -la supabase/*.sql
echo ""
echo "3. Verifique se executou SETUP_DATABASE.sql no Supabase Dashboard:"
echo "   - Acesse: https://supabase.com/dashboard"
echo "   - Projeto: wtmhdcntfwwdpomoznbt"
echo "   - SQL Editor → Cole supabase/SETUP_DATABASE.sql → Execute"
echo ""
echo "✅ Dúvidas? Leia: ERRO_PROFILES_SOLUCAO.md"
