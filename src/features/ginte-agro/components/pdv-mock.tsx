import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/ui/cn';

type FormField = {
  label: string;
  value: string;
  mono?: boolean;
};

const DESTINATARIO: ReadonlyArray<FormField> = [
  { label: 'CNPJ destinatário', value: '04.812.300/0001-58', mono: true },
  { label: 'Razão social', value: 'Cooperativa Cafés do Cerrado' },
  { label: 'Endereço', value: 'Patrocínio · MG' },
];

const PRODUTOS = [
  { ncm: '0901.11.10', desc: 'Café arábica em grão · sc 60kg', qty: '40,000', unit: 'SC' },
  { ncm: '1005.90.10', desc: 'Milho em grão · sc 60kg', qty: '25,000', unit: 'SC' },
] as const;

const TOTALS: ReadonlyArray<{ label: string; value: string; highlight?: boolean }> = [
  { label: 'Valor produtos', value: 'R$ 52.375,00' },
  { label: 'Base de cálc. ICMS', value: 'R$ 52.375,00' },
  { label: 'ICMS (Funrural)', value: 'R$  769,71' },
  { label: 'Valor total da nota', value: 'R$ 52.375,00', highlight: true },
];

export function PdvMock() {
  return (
    <Card
      className="bg-card/80 supports-backdrop-filter:bg-card/60 relative gap-0 overflow-hidden p-0 backdrop-blur-sm"
      data-testid="ginte-agro-pdv-mock"
    >
      <CardHeader className="from-primary to-primary/85 flex flex-row items-center gap-3 bg-linear-to-r px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
        </div>
        <span className="font-mono text-xs tracking-[0.15em] text-white/90 uppercase">
          Emissão · NFe rural
        </span>
        <span className="ml-auto font-mono text-[0.65rem] tracking-[0.2em] text-white/70 uppercase">
          série 001 · nº 8421
        </span>
      </CardHeader>

      <Separator />

      <CardContent className="space-y-4 p-5">
        <div className="border-border/60 bg-background/40 space-y-1.5 rounded-md border p-3">
          <p className="text-muted-foreground/80 font-mono text-[0.55rem] tracking-[0.25em] uppercase">
            Destinatário
          </p>
          <dl className="space-y-1">
            {DESTINATARIO.map((field) => (
              <div key={field.label} className="grid grid-cols-[110px_1fr] items-baseline gap-2">
                <dt className="text-muted-foreground/60 font-mono text-[0.6rem] tracking-tight">
                  {field.label}
                </dt>
                <dd
                  className={cn(
                    'text-foreground/90 text-xs',
                    field.mono && 'font-mono tabular-nums'
                  )}
                >
                  {field.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <p className="text-muted-foreground/80 font-mono text-[0.55rem] tracking-[0.25em] uppercase">
            Produtos
          </p>
          <div className="border-border/60 mt-1.5 overflow-hidden rounded-md border">
            <div className="bg-muted/40 grid grid-cols-[1fr_64px_44px] gap-2 px-2.5 py-1.5 font-mono text-[0.55rem] tracking-[0.15em] text-muted-foreground/70 uppercase">
              <span>NCM · Descrição</span>
              <span className="text-right">Qtd</span>
              <span className="text-right">Un</span>
            </div>
            {PRODUTOS.map((p, idx) => (
              <div
                key={p.ncm}
                className={cn(
                  'grid grid-cols-[1fr_64px_44px] items-center gap-2 px-2.5 py-1.5 text-[0.7rem]',
                  idx > 0 && 'border-border/40 border-t'
                )}
              >
                <div className="flex items-baseline gap-1.5">
                  <span className="text-muted-foreground/60 font-mono text-[0.6rem] tracking-tight tabular-nums">
                    {p.ncm}
                  </span>
                  <span className="text-foreground/90">{p.desc}</span>
                </div>
                <span className="text-foreground/90 text-right font-mono tabular-nums">{p.qty}</span>
                <span className="text-muted-foreground/70 text-right font-mono">{p.unit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-border/60 bg-background/40 grid grid-cols-2 gap-x-4 gap-y-2 rounded-md border p-3">
          {TOTALS.map((t) => (
            <div key={t.label} className="flex items-baseline justify-between gap-2">
              <span className="text-muted-foreground/70 font-mono text-[0.6rem] tracking-tight">
                {t.label}
              </span>
              <span
                className={cn(
                  'font-mono tabular-nums',
                  t.highlight
                    ? 'text-foreground text-base font-semibold'
                    : 'text-foreground/80 text-xs'
                )}
              >
                {t.value}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="border-border/60 bg-background/40 flex-1 truncate rounded-md border px-3 py-2 font-mono text-[0.6rem] tracking-tight text-muted-foreground/80">
            Chave: 3525 1004 8123 0001 5855 0010 0084 21 1100 8421 89
          </div>
          <div className="bg-primary text-primary-foreground inline-flex items-center justify-center rounded-md px-4 py-2 font-mono text-xs tracking-[0.2em] uppercase">
            Transmitir SEFAZ
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
