-- ============================================
-- VERSÃO SIMPLES - Copie e Cole Isto!
-- ============================================
-- Execute no Supabase Dashboard → SQL Editor
-- Cole TUDO de uma vez e clique em Executar

-- 1. CRIAR TABELA PROFILES
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT DEFAULT '',
  phone TEXT,
  university TEXT,
  city_origin TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 2. CRIAR TABELA REPUBLICS
CREATE TABLE IF NOT EXISTS public.republics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  address TEXT NOT NULL,
  neighborhood TEXT,
  city TEXT NOT NULL,
  state TEXT DEFAULT 'MG',
  rent_price NUMERIC(10,2) NOT NULL,
  spots_available INTEGER DEFAULT 1,
  total_spots INTEGER DEFAULT 1,
  gender_preference TEXT,
  amenities TEXT[] DEFAULT '{}',
  photos TEXT[] DEFAULT '{}',
  university_nearby TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 3. HABILITAR RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.republics ENABLE ROW LEVEL SECURITY;

-- 4. CRIAR POLÍTICAS PROFILES
CREATE POLICY "Profiles public" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = user_id);

-- 5. CRIAR POLÍTICAS REPUBLICS
CREATE POLICY "Republics public" ON public.republics FOR SELECT USING (true);
CREATE POLICY "Users insert own republics" ON public.republics FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "Users update own republics" ON public.republics FOR UPDATE USING (auth.uid() = owner_id);
CREATE POLICY "Users delete own republics" ON public.republics FOR DELETE USING (auth.uid() = owner_id);

-- ============================================
-- ✅ PRONTO! Se viu as mensagens acima,
--    limpe o cache (Ctrl+Shift+R) e teste!
-- ============================================