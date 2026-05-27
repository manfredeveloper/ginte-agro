import Link from 'next/link';

import { OrbitField } from '@/components/shared/orbit-field';
import { Button } from '@/components/ui/button';
import { ginteAgroConfig } from '@/config/ginte-agro';

const TRUST_BADGES = [
  'CPF / CNPJ',
  'Livro Caixa Digital',
  'NFe integrada',
  'Cooperativas',
] as const;

export function GinteAgroHero() {
  return (
    <section
      className="relative isolate overflow-hidden pt-12 pb-24 md:pt-20 md:pb-32"
      data-testid="ginte-agro-hero-section"
    >
      <OrbitField variant="hero" />
      <div className="relative container mx-auto px-4">
        <div className="mx-auto max-w-3xl space-y-8 text-center">
          <p
            className="text-muted-foreground animate-fade-in-up font-mono text-xs tracking-[0.25em] uppercase"
            style={{ '--stagger': 0 } as React.CSSProperties}
            data-testid="ginte-agro-hero-kicker"
          >
            GINTE AGRO · GESTÃO RURAL
          </p>
          <h1
            className="animate-fade-in-up text-4xl font-semibold tracking-[-0.02em] md:text-6xl lg:text-8xl"
            style={{ '--stagger': 1 } as React.CSSProperties}
            data-testid="ginte-agro-hero-heading"
          >
            Gestão no campo,
            <br />
            <span className="text-primary">do seu jeito.</span>
          </h1>
          <p
            className="text-muted-foreground animate-fade-in-up mx-auto max-w-xl text-lg md:text-xl"
            style={{ '--stagger': 2 } as React.CSSProperties}
            data-testid="ginte-agro-hero-description"
          >
            Sistema para produtores rurais, cooperativas e agroindústrias. Documentos fiscais,
            Livro Caixa Digital, controle de produção, cadastro de imóveis, financeiro e BI —
            feito para o produtor brasileiro.
          </p>
          <div
            className="animate-fade-in-up flex flex-wrap justify-center gap-3"
            style={{ '--stagger': 3 } as React.CSSProperties}
            data-testid="ginte-agro-hero-cta-group"
          >
            <Button asChild size="lg">
              <Link
                href={ginteAgroConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="ginte-agro-hero-cta-whatsapp"
              >
                Falar com especialista
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#modulos" data-testid="ginte-agro-hero-cta-modulos">
                Ver módulos
              </Link>
            </Button>
          </div>
          <div
            className="animate-fade-in-up flex flex-wrap justify-center gap-2"
            style={{ '--stagger': 4 } as React.CSSProperties}
            data-testid="ginte-agro-hero-trust-badges"
          >
            {TRUST_BADGES.map((badge) => (
              <span
                key={badge}
                className="border-border/60 bg-card/30 inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground"
              >
                {badge}
              </span>
            ))}
          </div>
          <p
            className="text-muted-foreground/80 animate-fade-in-up font-mono text-xs tracking-[0.2em] uppercase"
            style={{ '--stagger': 5 } as React.CSSProperties}
            data-testid="ginte-agro-hero-tagline"
          >
            Implantação assistida · suporte em português · do plantio à nota fiscal
          </p>
        </div>
      </div>
    </section>
  );
}
