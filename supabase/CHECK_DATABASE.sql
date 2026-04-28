-- ============================================
-- VERIFICAÇÃO DO BANCO SUPABASE
-- ============================================
-- Execute este script para verificar se as tabelas foram criadas

-- 1. Verificar se as tabelas existem
SELECT
  schemaname,
  tablename,
  tableowner
FROM pg_tables
WHERE schemaname = 'public'
  AND tablename IN ('profiles', 'republics')
ORDER BY tablename;

-- 2. Verificar estrutura da tabela profiles
\d public.profiles;

-- 3. Verificar estrutura da tabela republics
\d public.republics;

-- 4. Verificar políticas RLS
SELECT
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- 5. Verificar triggers
SELECT
  event_object_schema,
  event_object_table,
  trigger_name,
  event_manipulation,
  action_timing
FROM information_schema.triggers
WHERE event_object_schema = 'public'
ORDER BY event_object_table, trigger_name;

-- 6. Verificar funções
SELECT
  routine_schema,
  routine_name,
  routine_type
FROM information_schema.routines
WHERE routine_schema = 'public'
  AND routine_name IN ('handle_new_user', 'update_updated_at_column')
ORDER BY routine_name;

-- ============================================
-- RESULTADO ESPERADO:
-- ============================================
-- Tabelas encontradas: profiles, republics
-- RLS: ENABLED em ambas as tabelas
-- Políticas: 3 para profiles, 4 para republics
-- Triggers: update_*_updated_at para ambas
-- Funções: handle_new_user, update_updated_at_column