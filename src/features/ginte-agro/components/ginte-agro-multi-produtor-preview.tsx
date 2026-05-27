import { Check } from 'lucide-react';

import { MultiProdutorMock } from './multi-produtor-mock';

const BULLETS = [
  'Inscrições estaduais múltiplas — emissão independente',
  'Cadastro de imóvel rural com talhões e proprietários',
  'Relatórios consolidados ou por produtor',
  'Agro fiscal integrado com Receita Federal',
] as const;

export function GinteAgroMultiProdutorPreview() {
  return (
    <section
      id="multi-produtor"
      className="scroll-mt-24 py-24"
      data-testid="ginte-agro-multi-produtor-section"
    >
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div data-testid="ginte-agro-multi-produtor-mock-wrapper">
            <MultiProdutorMock />
          </div>
          <div className="space-y-6" data-testid="ginte-agro-multi-produtor-text">
            <p
              className="text-muted-foreground/80 font-mono text-xs tracking-[0.25em] uppercase"
              data-testid="ginte-agro-multi-produtor-kicker"
            >
              COOPERATIVAS · MULTI-PRODUTOR
            </p>
            <h2
              className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl"
              data-testid="ginte-agro-multi-produtor-heading"
            >
              Cada produtor com sua inscrição, tudo em um painel
            </h2>
            <p
              className="text-muted-foreground text-base/relaxed"
              data-testid="ginte-agro-multi-produtor-description"
            >
              Cadastre vários produtores rurais com inscrições estaduais independentes. Emissão
              fiscal separada, controle por proprietário e relatórios consolidados para a
              cooperativa.
            </p>
            <ul className="space-y-3" data-testid="ginte-agro-multi-produtor-bullets">
              {BULLETS.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <Check className="text-primary mt-0.5 size-5 shrink-0" aria-hidden="true" />
                  <span className="text-muted-foreground text-sm/relaxed">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
