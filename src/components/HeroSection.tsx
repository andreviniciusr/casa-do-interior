import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Search, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import heroBg from '@/assets/hero-bg.jpg';

export function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt="Bairro universitário"
        className="absolute inset-0 h-full w-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="hero-overlay absolute inset-0" />
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-800 text-primary-foreground mb-6 leading-tight">
            Encontre sua <span className="text-primary">república</span>
            <br />ideal para estudar
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10">
            Conectamos estudantes do interior com repúblicas universitárias. Moradia segura, acessível e perto da sua faculdade.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link to="/republicas">
            <Button size="lg" className="text-lg px-8 gap-2">
              <Search className="h-5 w-5" />
              Buscar Repúblicas
            </Button>
          </Link>
          <Link to="/nova-republica">
            <Button size="lg" variant="outline" className="text-lg px-8 gap-2 bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20">
              <MapPin className="h-5 w-5" />
              Anunciar Vaga
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 flex justify-center gap-12 text-primary-foreground/70"
        >
          {[
            { value: '500+', label: 'Repúblicas' },
            { value: '2.000+', label: 'Estudantes' },
            { value: '50+', label: 'Cidades' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-heading font-bold text-primary-foreground">{stat.value}</div>
              <div className="text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
