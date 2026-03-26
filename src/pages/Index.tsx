import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { motion } from 'framer-motion';
import { Home, Shield, Users } from 'lucide-react';

const features = [
  {
    icon: Home,
    title: 'Repúblicas Verificadas',
    description: 'Todos os anúncios passam por verificação para garantir sua segurança.',
  },
  {
    icon: Users,
    title: 'Comunidade Estudantil',
    description: 'Conecte-se com outros estudantes e encontre companheiros de moradia.',
  },
  {
    icon: Shield,
    title: 'Segurança em Primeiro Lugar',
    description: 'Perfis verificados e avaliações para você morar com tranquilidade.',
  },
];

export default function Index() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />

      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
            Por que usar o RepúblicaFácil?
          </h2>
          <p className="text-muted-foreground text-center max-w-xl mx-auto mb-12">
            A forma mais simples de encontrar moradia universitária no interior.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-card rounded-lg border p-8 text-center"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <f.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-card-foreground mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} RepúblicaFácil. Feito para estudantes, por estudantes.
        </div>
      </footer>
    </div>
  );
}
