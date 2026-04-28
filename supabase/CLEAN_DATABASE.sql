-- ============================================
-- LIMPAR E RECRIAR BANCO SUPABASE
-- ============================================
-- Use este script APENAS se o SETUP_DATABASE.sql não funcionou
-- ⚠️  ATENÇÃO: Isso vai APAGAR TODOS os dados existentes!

-- 1. Remover triggers primeiro
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP TRIGGER IF EXISTS update_profiles_updated_at ON public.profiles;
DROP TRIGGER IF EXISTS update_republics_updated_at ON public.republics;

-- 2. Remover políticas
DROP POLICY IF EXISTS "Profiles are viewable by everyone" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Republics are viewable by everyone" ON public.republics;
DROP POLICY IF EXISTS "Users can insert their own republics" ON public.republics;
DROP POLICY IF EXISTS "Users can update their own republics" ON public.republics;
DROP POLICY IF EXISTS "Users can delete their own republics" ON public.republics;

-- 3. Remover tabelas
DROP TABLE IF EXISTS public.republics CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;

-- 4. Remover funções
DROP FUNCTION IF EXISTS public.handle_new_user() CASCADE;
DROP FUNCTION IF EXISTS public.update_updated_at_column() CASCADE;

-- 5. Remover índices
DROP INDEX IF EXISTS idx_republics_city;
DROP INDEX IF EXISTS idx_republics_active;
DROP INDEX IF EXISTS idx_republics_price;

-- ============================================
-- ✅ BANCO LIMPO! Agora execute SETUP_DATABASE.sql
-- ============================================