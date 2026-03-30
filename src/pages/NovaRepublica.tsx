import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/lib/auth';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

export default function NovaRepublica() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const getErrorMessage = (err: unknown): string => {
    if (err instanceof Error) return err.message;
    return 'Não foi possível cadastrar a república.';
  };

  const [form, setForm] = useState({
    name: '',
    description: '',
    address: '',
    neighborhood: '',
    city: '',
    state: 'MG',
    rent_price: '',
    spots_available: '1',
    total_spots: '1',
    gender_preference: 'misto',
    university_nearby: '',
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.from('republics').insert({
        owner_id: user.id,
        name: form.name,
        description: form.description || null,
        address: form.address,
        neighborhood: form.neighborhood || null,
        city: form.city,
        state: form.state,
        rent_price: parseFloat(form.rent_price),
        spots_available: parseInt(form.spots_available),
        total_spots: parseInt(form.total_spots),
        gender_preference: form.gender_preference,
        university_nearby: form.university_nearby || null,
      });

      if (error) throw error;

      toast({ title: 'República cadastrada!', description: 'Seu anúncio já está disponível.' });
      navigate('/republicas');
    } catch (err: unknown) {
      toast({ title: 'Erro', description: getErrorMessage(err), variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <p className="text-muted-foreground mb-4">Você precisa estar logado para anunciar.</p>
            <Button onClick={() => navigate('/login')}>Fazer Login</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto max-w-2xl px-4 py-8">
        <h1 className="font-heading text-3xl font-bold text-foreground mb-2">Cadastrar República</h1>
        <p className="text-muted-foreground mb-8">Preencha os dados da sua república para anunciar vagas</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <Label htmlFor="name">Nome da República *</Label>
            <Input id="name" required value={form.name} onChange={(e) => handleChange('name', e.target.value)} placeholder="Ex: República dos Engenheiros" />
          </div>

          <div>
            <Label htmlFor="description">Descrição</Label>
            <Textarea id="description" value={form.description} onChange={(e) => handleChange('description', e.target.value)} placeholder="Conte sobre a república, regras, ambiente..." rows={4} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="address">Endereço *</Label>
              <Input id="address" required value={form.address} onChange={(e) => handleChange('address', e.target.value)} placeholder="Rua, número" />
            </div>
            <div>
              <Label htmlFor="neighborhood">Bairro</Label>
              <Input id="neighborhood" value={form.neighborhood} onChange={(e) => handleChange('neighborhood', e.target.value)} placeholder="Bairro" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="city">Cidade *</Label>
              <Input id="city" required value={form.city} onChange={(e) => handleChange('city', e.target.value)} placeholder="Ex: Viçosa" />
            </div>
            <div>
              <Label htmlFor="state">Estado</Label>
              <Input id="state" value={form.state} onChange={(e) => handleChange('state', e.target.value)} placeholder="UF" maxLength={2} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="rent_price">Aluguel (R$) *</Label>
              <Input id="rent_price" type="number" required min="0" step="0.01" value={form.rent_price} onChange={(e) => handleChange('rent_price', e.target.value)} placeholder="500.00" />
            </div>
            <div>
              <Label htmlFor="spots_available">Vagas disponíveis *</Label>
              <Input id="spots_available" type="number" required min="1" value={form.spots_available} onChange={(e) => handleChange('spots_available', e.target.value)} />
            </div>
            <div>
              <Label htmlFor="total_spots">Total de vagas *</Label>
              <Input id="total_spots" type="number" required min="1" value={form.total_spots} onChange={(e) => handleChange('total_spots', e.target.value)} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label>Tipo de República</Label>
              <Select value={form.gender_preference} onValueChange={(v) => handleChange('gender_preference', v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="misto">Mista</SelectItem>
                  <SelectItem value="masculino">Masculina</SelectItem>
                  <SelectItem value="feminino">Feminina</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="university_nearby">Universidade próxima</Label>
              <Input id="university_nearby" value={form.university_nearby} onChange={(e) => handleChange('university_nearby', e.target.value)} placeholder="Ex: UFV, UFOP" />
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Cadastrando...' : 'Cadastrar República'}
          </Button>
        </form>
      </div>
    </div>
  );
}
