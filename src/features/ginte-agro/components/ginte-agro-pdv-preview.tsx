import { Check } from 'lucide-react';

import { PdvMock } from './pdv-mock';

const BULLETS = [
  'Destinatário PF/PJ + endereço + cooperativa preenchidos por CNPJ ou CPF',
  'NCM e CFOP por produto, com ICMS Funrural calculado automaticamente',
  'IMendes corrige tributação incorreta antes de transmitir pra SEFAZ',
  'Chave fiscal gerada, XML guardado e contador recebe direto no painel',
] as const;

export function GinteAgroPdvPreview() {
  return (
    <section id="pdv" className="scroll-mt-24 py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <p className="text-muted-foreground/80 font-mono text-xs tracking-[0.25em] uppercase">
              FISCAL · NFe / NFCe / NFSe
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
              Emissão fiscal que entende o produtor
            </h2>
            <p className="text-muted-foreground text-base/relaxed">
              Plataforma fiscal pensada pra operação rural: NFe pra venda a granel, NFCe pra varejo
              no balcão, NFSe pra serviço. Entrada automática via XML e correção tributária IMendes
              antes de qualquer emissão.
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
          <PdvMock />
        </div>
      </div>
    </section>
  );
}
