import { Check } from 'lucide-react';

import { LivroCaixaMock } from './livro-caixa-mock';

const BULLETS = [
  'Lançamento automático a partir de NFe emitida e recebida',
  'Conciliação bancária integrada com os principais bancos',
  'Relatórios prontos para o contador com um clique',
  'Atende CPF, Lucro Real e Lucro Presumido',
] as const;

export function GinteAgroLivroCaixaPreview() {
  return (
    <section
      id="livro-caixa"
      className="scroll-mt-24 py-24"
      data-testid="ginte-agro-livro-caixa-section"
    >
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6" data-testid="ginte-agro-livro-caixa-text">
            <p
              className="text-muted-foreground/80 font-mono text-xs tracking-[0.25em] uppercase"
              data-testid="ginte-agro-livro-caixa-kicker"
            >
              LIVRO CAIXA DIGITAL
            </p>
            <h2
              className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl"
              data-testid="ginte-agro-livro-caixa-heading"
            >
              Toda a sua escrituração, do campo ao contador
            </h2>
            <p
              className="text-muted-foreground text-base/relaxed"
              data-testid="ginte-agro-livro-caixa-description"
            >
              O Livro Caixa Digital do Ginte Agro atende Pessoa Física (CPF), Lucro Real e Lucro
              Presumido. Chega de acumular papel: lançamentos automáticos a partir das notas fiscais
              emitidas.
            </p>
            <ul className="space-y-3" data-testid="ginte-agro-livro-caixa-bullets">
              {BULLETS.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <Check className="text-primary mt-0.5 size-5 shrink-0" aria-hidden="true" />
                  <span className="text-muted-foreground text-sm/relaxed">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
          <div data-testid="ginte-agro-livro-caixa-mock-wrapper">
            <LivroCaixaMock />
          </div>
        </div>
      </div>
    </section>
  );
}
