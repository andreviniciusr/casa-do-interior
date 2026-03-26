import { Link } from 'react-router-dom';
import { MapPin, Users, DollarSign } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface RepublicCardProps {
  id: string;
  name: string;
  city: string;
  neighborhood?: string | null;
  rent_price: number;
  spots_available: number;
  total_spots: number;
  gender_preference?: string | null;
  university_nearby?: string | null;
  description?: string | null;
}

export function RepublicCard({
  id, name, city, neighborhood, rent_price,
  spots_available, total_spots, gender_preference,
  university_nearby, description,
}: RepublicCardProps) {
  const genderLabel: Record<string, string> = {
    masculino: 'Masculina',
    feminino: 'Feminina',
    misto: 'Mista',
  };

  return (
    <Link to={`/republica/${id}`}>
      <div className="card-republic rounded-lg border bg-card p-5 cursor-pointer">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-heading text-lg font-semibold text-card-foreground">{name}</h3>
          {gender_preference && (
            <Badge variant="secondary" className="text-xs">
              {genderLabel[gender_preference] ?? gender_preference}
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-1 text-muted-foreground text-sm mb-2">
          <MapPin className="h-3.5 w-3.5" />
          <span>{neighborhood ? `${neighborhood}, ${city}` : city}</span>
        </div>

        {university_nearby && (
          <p className="text-xs text-muted-foreground mb-3">Próximo a {university_nearby}</p>
        )}

        {description && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{description}</p>
        )}

        <div className="flex items-center justify-between pt-3 border-t">
          <div className="flex items-center gap-1 text-primary font-semibold">
            <DollarSign className="h-4 w-4" />
            <span>R$ {rent_price.toFixed(2)}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground text-sm">
            <Users className="h-4 w-4" />
            <span>{spots_available}/{total_spots} vagas</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
