import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Navbar } from '@/components/Navbar';
import { RepublicCard } from '@/components/RepublicCard';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, SlidersHorizontal } from 'lucide-react';

type Republic = {
  id: string;
  name: string;
  city: string;
  neighborhood: string | null;
  rent_price: number;
  spots_available: number;
  total_spots: number;
  gender_preference: string | null;
  university_nearby: string | null;
  description: string | null;
};

export default function Republicas() {
  const [republics, setRepublics] = useState<Republic[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [genderFilter, setGenderFilter] = useState<string>('all');

  useEffect(() => {
    fetchRepublics();
  }, []);

  const fetchRepublics = async () => {
    const { data } = await supabase
      .from('republics')
      .select('id, name, city, neighborhood, rent_price, spots_available, total_spots, gender_preference, university_nearby, description')
      .eq('is_active', true)
      .gt('spots_available', 0)
      .order('created_at', { ascending: false });

    setRepublics(data ?? []);
    setLoading(false);
  };

  const filtered = republics.filter((r) => {
    const matchesSearch =
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.city.toLowerCase().includes(search.toLowerCase()) ||
      (r.university_nearby?.toLowerCase().includes(search.toLowerCase()) ?? false);
    const matchesGender = genderFilter === 'all' || r.gender_preference === genderFilter;
    return matchesSearch && matchesGender;
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="font-heading text-3xl font-bold text-foreground mb-2">Repúblicas Disponíveis</h1>
        <p className="text-muted-foreground mb-8">Encontre a moradia perfeita perto da sua faculdade</p>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por cidade, nome ou universidade..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={genderFilter} onValueChange={setGenderFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="masculino">Masculina</SelectItem>
              <SelectItem value="feminino">Feminina</SelectItem>
              <SelectItem value="misto">Mista</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-48 rounded-lg bg-muted animate-pulse" />
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((r) => (
              <RepublicCard key={r.id} {...r} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">Nenhuma república encontrada.</p>
            <p className="text-muted-foreground text-sm mt-1">Tente ajustar os filtros de busca.</p>
          </div>
        )}
      </div>
    </div>
  );
}
