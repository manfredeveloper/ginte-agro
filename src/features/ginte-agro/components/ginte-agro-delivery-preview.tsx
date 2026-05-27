import { Check } from 'lucide-react';

import { DeliveryBoardMock } from './delivery-board-mock';

const BULLETS = [
  'Painel kanban: Matéria-prima · Em transformação · Acabado · Vendido',
  'Rastreabilidade por lote em cada etapa da produção',
  'Etiquetas personalizadas com lote, validade e dados variados',
  'Custo apurado por lote: matéria-prima, mão-de-obra e fiscal',
] as const;

export function GinteAgroDeliveryPreview() {
  return (
    <section id="delivery" className="scroll-mt-24 py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <DeliveryBoardMock />
          <div className="space-y-6">
            <p className="text-muted-foreground/80 font-mono text-xs tracking-[0.25em] uppercase">
              PRODUÇÃO · LOTE A LOTE
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
              Da matéria-prima ao produto acabado
            </h2>
            <p className="text-muted-foreground text-base/relaxed">
              Painel de produção integrado ao fiscal: cada lote tem rastreabilidade, custo e
              etiqueta. Auditoria sanitária e cooperativa ficam descomplicadas.
            </p>
            <ul className="space-y-3">
              {BULLETS.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <Check className="text-primary mt-0.5 size-5 shrink-0" />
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
