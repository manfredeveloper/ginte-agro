import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/ui/cn';

const NOTAS = [
  {
    id: 'NFe 8421',
    badge: null,
    timer: '14:22:08',
    total: 'R$ 14.820,00',
    accent: false,
  },
  {
    id: 'NFe 8423',
    badge: 'IMendes ok',
    timer: '14:18:42',
    total: 'R$ 6.350,00',
    accent: true,
  },
  {
    id: 'NFCe 1180',
    badge: null,
    timer: '13:11:02',
    total: 'R$ 240,00',
    accent: false,
  },
  {
    id: 'NFe 8425',
    badge: null,
    timer: '12:46:47',
    total: 'R$ 8.740,00',
    accent: false,
  },
] as const;

const TABS = ['Hoje', 'Emitidas', 'Em processo', 'Erros', 'Canceladas'] as const;

export function ComandaCard() {
  return (
    <Card
      className="bg-card/85 supports-backdrop-filter:bg-card/65 relative gap-0 overflow-hidden p-0 backdrop-blur-sm"
      data-testid="ginte-agro-comanda-card"
    >
      <CardHeader
        className="from-primary to-primary/85 flex flex-row items-center gap-3 bg-linear-to-r px-4 py-3"
        data-testid="ginte-agro-comanda-header"
      >
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
        </div>
        <span className="font-mono text-xs tracking-[0.15em] text-white/90 uppercase">
          Notas Fiscais
        </span>
      </CardHeader>

      <Separator />

      <CardContent className="space-y-5 p-5">
        <div className="flex flex-wrap items-center gap-2">
          {TABS.map((tab, idx) => {
            const active = idx === 0;
            return (
              <span
                key={tab}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.15em] uppercase',
                  active
                    ? 'bg-primary/15 text-primary border-primary/30'
                    : 'border-border/60 text-muted-foreground/80'
                )}
              >
                {active ? <span className="bg-primary size-1.5 rounded-full" /> : null}
                {tab}
              </span>
            );
          })}
        </div>

        <ul className="grid gap-3 sm:grid-cols-2">
          {NOTAS.map((nota) => (
            <li
              key={nota.id}
              className={cn(
                'rounded-lg border p-3',
                nota.accent ? 'border-primary/35 bg-primary/5' : 'border-border/60 bg-card/60'
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-foreground text-base font-semibold tabular-nums">
                  {nota.id}
                </span>
                <span className="text-muted-foreground/60 size-1 rounded-full bg-current" />
              </div>
              {nota.badge ? (
                <span className="bg-primary/15 text-primary border-primary/30 mt-2 inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[0.6rem] tracking-widest uppercase">
                  <span className="bg-primary size-1 animate-pulse rounded-full" />
                  {nota.badge}
                </span>
              ) : null}
              <div className="mt-3 flex items-center justify-between gap-2 font-mono text-[0.65rem] tracking-widest uppercase">
                <span className="text-muted-foreground/80">{nota.timer}</span>
                <span className="text-foreground/90 font-semibold tracking-normal">
                  {nota.total}
                </span>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="border-border/60 text-muted-foreground/80 rounded-md border px-2 py-1 font-mono text-[0.6rem] tracking-[0.15em] uppercase">
                  Ver
                </span>
                <span
                  className={cn(
                    'rounded-md px-2 py-1 font-mono text-[0.6rem] tracking-[0.15em] uppercase',
                    nota.accent ? 'bg-primary text-white' : 'bg-foreground/85 text-background'
                  )}
                >
                  Emitir
                </span>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>

      <Separator />

      <CardFooter className="text-muted-foreground/80 flex items-center justify-between px-5 py-3 font-mono text-[0.6rem] tracking-[0.2em] uppercase">
        <span>3 em processo · 48 emitidas hoje</span>
        <span className="text-primary inline-flex items-center gap-1.5">
          <span className="bg-primary size-1.5 animate-pulse rounded-full" />
          sefaz online
        </span>
      </CardFooter>
    </Card>
  );
}
