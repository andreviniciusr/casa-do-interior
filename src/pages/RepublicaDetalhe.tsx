import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Navbar } from '@/components/Navbar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Users, DollarSign, ArrowLeft, Mail } from 'lucide-react';

interface RepublicDetail {
  id: string;
  name: string;
  description: string | null;
  address: string;
  neighborhood: string | null;
  city: string;
  state: string;
  rent_price: number;
  spots_available: number;
  total_spots: number;
  gender_preference: string | null;
  university_nearby: string | null;
  owner_id: string;
  created_at: string;
}

export default function RepublicaDetalhe() {
  const { id } = useParams();
  const [republic, setRepublic] = useState<RepublicDetail | null>(null);
  const [ownerEmail, setOwnerEmail] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    (async () => {
      const { data } = await supabase
        .from('republics')
        .select('*')
        .eq('id', id)
        .single();
      setRepublic(data);

      if (data) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('full_name')
          .eq('user_id', data.owner_id)
          .single();
        if (profile) setOwnerEmail(profile.full_name || 'Anunciante');
      }
      setLoading(false);
    })();
  }, [id]);

  const genderLabel: Record<string, string> = {
    masculino: 'Masculina',
    feminino: 'Feminina',
    misto: 'Mista',
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="h-64 bg-muted rounded-lg animate-pulse" />
        </div>
      </div>
    );
  }

  if (!republic) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center">
          <p className="text-muted-foreground text-lg">República não encontrada.</p>
          <Link to="/republicas">
            <Button variant="outline" className="mt-4">Voltar</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto max-w-3xl px-4 py-8">
        <Link to="/republicas" className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="h-4 w-4" />
          Voltar para listagem
        </Link>

        <div className="bg-card border rounded-lg p-8">
          <div className="flex items-start justify-between mb-4">
            <h1 className="font-heading text-2xl md:text-3xl font-bold text-card-foreground">{republic.name}</h1>
            {republic.gender_preference && (
              <Badge variant="secondary">{genderLabel[republic.gender_preference] ?? republic.gender_preference}</Badge>
            )}
          </div>

          <div className="flex items-center gap-1 text-muted-foreground mb-1">
            <MapPin className="h-4 w-4" />
            <span>{republic.address}{republic.neighborhood ? `, ${republic.neighborhood}` : ''}</span>
          </div>
          <p className="text-muted-foreground text-sm mb-6">{republic.city} - {republic.state}</p>

          {republic.university_nearby && (
            <p className="text-sm text-muted-foreground mb-4">📚 Próximo a <strong>{republic.university_nearby}</strong></p>
          )}

          {republic.description && (
            <div className="mb-6">
              <h2 className="font-heading font-semibold text-card-foreground mb-2">Sobre</h2>
              <p className="text-muted-foreground">{republic.description}</p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-secondary/50 rounded-lg">
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Aluguel</p>
                <p className="font-semibold text-card-foreground">R$ {republic.rent_price.toFixed(2)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Vagas</p>
                <p className="font-semibold text-card-foreground">{republic.spots_available} de {republic.total_spots} disponíveis</p>
              </div>
            </div>
          </div>

          <div className="border-t pt-4">
            <p className="text-sm text-muted-foreground mb-3">Anunciado por <strong>{ownerEmail}</strong></p>
            <Button className="gap-2">
              <Mail className="h-4 w-4" />
              Entrar em Contato
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
