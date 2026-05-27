import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/ui/cn';

type LedgerRow = {
  date: string;
  description: string;
  entry: string | null;
  exit: string | null;
};

const ROWS: ReadonlyArray<LedgerRow> = [
  { date: '2026-01-15', description: 'Venda soja · Lote 12', entry: 'R$ 42.800,00', exit: null },
  {
    date: '2026-01-18',
    description: 'Insumos · Cooperativa X',
    entry: null,
    exit: 'R$ 8.200,00',
  },
  {
    date: '2026-02-01',
    description: 'Venda milho · Safra 25/26',
    entry: 'R$ 28.500,00',
    exit: null,
  },
  {
    date: '2026-02-10',
    description: 'Manutenção colheitadeira',
    entry: null,
    exit: 'R$ 3.750,00',
  },
];

export function LivroCaixaMock() {
  return (
    <Card
      className="bg-card/80 supports-backdrop-filter:bg-card/60 gap-0 overflow-hidden p-0 backdrop-blur-sm"
      data-testid="ginte-agro-livro-caixa-mock"
    >
      <CardHeader className="from-primary to-primary/85 flex flex-row items-center gap-3 bg-linear-to-r px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
        </div>
        <span className="font-mono text-xs tracking-[0.15em] text-white/90 uppercase">
          Livro Caixa Digital
        </span>
        <span className="ml-auto font-mono text-[0.65rem] tracking-[0.2em] text-white/70 uppercase">
          Safra 25/26
        </span>
      </CardHeader>

      <Separator />

      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full font-mono text-[0.6rem]" aria-label="Extrato Livro Caixa Digital">
            <thead>
              <tr className="bg-muted/40 border-border/60 border-b">
                <th className="text-muted-foreground/70 px-3 py-2 text-left tracking-[0.15em] uppercase">
                  Data
                </th>
                <th className="text-muted-foreground/70 px-3 py-2 text-left tracking-[0.15em] uppercase">
                  Descrição
                </th>
                <th className="text-muted-foreground/70 px-3 py-2 text-right tracking-[0.15em] uppercase">
                  Entrada
                </th>
                <th className="text-muted-foreground/70 px-3 py-2 text-right tracking-[0.15em] uppercase">
                  Saída
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, idx) => (
                <tr
                  key={row.date + row.description}
                  className={cn(
                    'border-border/40 border-b last:border-0',
                    idx % 2 === 1 && 'bg-muted/20'
                  )}
                >
                  <td className="text-muted-foreground/60 px-3 py-2.5 tabular-nums">{row.date}</td>
                  <td className="text-foreground/80 px-3 py-2.5">{row.description}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">
                    {row.entry ? (
                      <span className="text-emerald-500 font-semibold">{row.entry}</span>
                    ) : (
                      <span className="text-muted-foreground/40">—</span>
                    )}
                  </td>
                  <td className="px-3 py-2.5 text-right tabular-nums">
                    {row.exit ? (
                      <span className="text-rose-400 font-semibold">{row.exit}</span>
                    ) : (
                      <span className="text-muted-foreground/40">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-muted/40 border-border/60 border-t">
                <td
                  colSpan={2}
                  className="text-foreground/90 px-3 py-2.5 font-semibold tracking-[0.15em] uppercase"
                >
                  Total
                </td>
                <td className="text-emerald-500 px-3 py-2.5 text-right font-semibold tabular-nums">
                  R$ 71.300,00
                </td>
                <td className="text-rose-400 px-3 py-2.5 text-right font-semibold tabular-nums">
                  R$ 11.950,00
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
