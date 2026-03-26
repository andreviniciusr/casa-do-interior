
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TABLE public.profiles (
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

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Profiles are viewable by everyone" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE USING (auth.uid() = user_id);

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id, full_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', ''));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE TABLE public.republics (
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

ALTER TABLE public.republics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Republics are viewable by everyone" ON public.republics FOR SELECT USING (true);
CREATE POLICY "Users can insert their own republics" ON public.republics FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "Users can update their own republics" ON public.republics FOR UPDATE USING (auth.uid() = owner_id);
CREATE POLICY "Users can delete their own republics" ON public.republics FOR DELETE USING (auth.uid() = owner_id);

CREATE TRIGGER update_republics_updated_at BEFORE UPDATE ON public.republics
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX idx_republics_city ON public.republics(city);
CREATE INDEX idx_republics_active ON public.republics(is_active);
CREATE INDEX idx_republics_price ON public.republics(rent_price);
