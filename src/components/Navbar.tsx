import { Link } from 'react-router-dom';
import { useAuth } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Home, LogOut, Plus, User } from 'lucide-react';

export function Navbar() {
  const { user, signOut } = useAuth();

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <Home className="h-6 w-6 text-primary" />
          <span className="font-heading text-xl font-bold text-foreground">RepúblicaFácil</span>
        </Link>

        <div className="flex items-center gap-3">
          <Link to="/republicas">
            <Button variant="ghost" size="sm">Buscar Repúblicas</Button>
          </Link>
          {user ? (
            <>
              <Link to="/nova-republica">
                <Button size="sm" className="gap-1">
                  <Plus className="h-4 w-4" />
                  Anunciar
                </Button>
              </Link>
              <Link to="/perfil">
                <Button variant="ghost" size="icon">
                  <User className="h-4 w-4" />
                </Button>
              </Link>
              <Button variant="ghost" size="icon" onClick={signOut}>
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <Link to="/login">
              <Button size="sm">Entrar</Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
