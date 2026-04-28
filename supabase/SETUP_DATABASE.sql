-- ============================================
-- SETUP DO BANCO SUPABASE - EXECUTE ISTO!
-- ============================================
-- 
-- Para executar:
-- 1. Vá para: https://supabase.com/dashboard
-- 2. Selecione projeto: wtmhdcntfwwdpomoznbt
-- 3. Clique em: SQL Editor
-- 4. Cole este conteúdo e execute (Ctrl+Enter)
--

-- ============================================
-- 1. Criar função para atualizar timestamp
-- ============================================
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- ============================================
-- 2. Criar tabela PROFILES
-- ============================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL DEFAULT '',
  phone TEXT,
  university TEXT,
  city_origin TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Habilitar RLS (Row Level Security)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Políticas de segurança
DROP POLICY IF EXISTS "Profiles are viewable by everyone" ON public.profiles;
CREATE POLICY "Profiles are viewable by everyone" ON public.profiles FOR SELECT USING (true);

DROP POLICY IF EXISTS "Users can insert their own profile" ON public.profiles;
CREATE POLICY "Users can insert their own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE USING (auth.uid() = user_id);

-- Trigger para atualizar timestamp
DROP TRIGGER IF EXISTS update_profiles_updated_at ON public.profiles;
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Função para criar profile automaticamente quando usuário se registra
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id, full_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', ''));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Trigger para executar função quando novo usuário é criado
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- 3. Criar tabela REPUBLICS
-- ============================================
CREATE TABLE IF NOT EXISTS public.republics (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  address TEXT NOT NULL,
  neighborhood TEXT,
  city TEXT NOT NULL,
  state TEXT NOT NULL DEFAULT 'MG',
  rent_price NUMERIC(10,2) NOT NULL,
  spots_available INTEGER NOT NULL DEFAULT 1,
  total_spots INTEGER NOT NULL DEFAULT 1,
  gender_preference TEXT CHECK (gender_preference IN ('masculino', 'feminino', 'misto')),
  amenities TEXT[] DEFAULT '{}',
  photos TEXT[] DEFAULT '{}',
  university_nearby TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Habilitar RLS
ALTER TABLE public.republics ENABLE ROW LEVEL SECURITY;

-- Políticas de segurança
DROP POLICY IF EXISTS "Republics are viewable by everyone" ON public.republics;
CREATE POLICY "Republics are viewable by everyone" ON public.republics FOR SELECT USING (true);

DROP POLICY IF EXISTS "Users can insert their own republics" ON public.republics;
CREATE POLICY "Users can insert their own republics" ON public.republics FOR INSERT WITH CHECK (auth.uid() = owner_id);

DROP POLICY IF EXISTS "Users can update their own republics" ON public.republics;
CREATE POLICY "Users can update their own republics" ON public.republics FOR UPDATE USING (auth.uid() = owner_id);

DROP POLICY IF EXISTS "Users can delete their own republics" ON public.republics;
CREATE POLICY "Users can delete their own republics" ON public.republics FOR DELETE USING (auth.uid() = owner_id);

-- Trigger para atualizar timestamp
DROP TRIGGER IF EXISTS update_republics_updated_at ON public.republics;
CREATE TRIGGER update_republics_updated_at BEFORE UPDATE ON public.republics
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Índices para performance
CREATE INDEX IF NOT EXISTS idx_republics_city ON public.republics(city);
CREATE INDEX IF NOT EXISTS idx_republics_active ON public.republics(is_active);
CREATE INDEX IF NOT EXISTS idx_republics_price ON public.republics(rent_price);

-- ============================================
-- 4. Dados de seed (opcional)
-- ============================================
-- Descomente se quiser criar usuário demo:
--
-- INSERT INTO auth.users (id, instance_id, aud, role, email, encrypted_password, email_confirmed_at, created_at, updated_at, confirmation_token, recovery_token)
-- VALUES (
--   'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
--   '00000000-0000-0000-0000-000000000000',
--   'authenticated',
--   'authenticated',
--   'demo@republicafacil.com',
--   crypt('demopassword123', gen_salt('bf')),
--   now(),
--   now(),
--   now(),
--   '',
--   ''
-- );

-- ============================================
-- ✅ Pronto! Tabelas criadas com sucesso
-- ============================================
