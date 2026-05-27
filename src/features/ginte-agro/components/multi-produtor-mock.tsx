import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

type ProducerCard = {
  name: string;
  cpfMasked: string;
  ie: string;
  nfeCount: string;
};

const PRODUCERS: ReadonlyArray<ProducerCard> = [
  {
    name: 'Fazenda Boa Vista',
    cpfMasked: '***.***.***-12',
    ie: 'IE 023.456.789-01',
    nfeCount: '12 NFe este mês',
  },
  {
    name: 'Sítio São Jorge',
    cpfMasked: '***.***.***-47',
    ie: 'IE 031.872.654-09',
    nfeCount: '7 NFe este mês',
  },
  {
    name: 'Estância Primavera',
    cpfMasked: '***.***.***-83',
    ie: 'IE 019.234.510-22',
    nfeCount: '19 NFe este mês',
  },
];

export function MultiProdutorMock() {
  return (
    <Card
      className="bg-card/80 supports-backdrop-filter:bg-card/60 gap-0 overflow-hidden p-0 backdrop-blur-sm"
      data-testid="ginte-agro-multi-produtor-mock"
    >
      <CardHeader className="from-primary to-primary/85 flex flex-row items-center gap-3 bg-linear-to-r px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
        </div>
        <span className="font-mono text-xs tracking-[0.15em] text-white/90 uppercase">
          Painel da Cooperativa
        </span>
        <span className="ml-auto font-mono text-[0.65rem] tracking-[0.2em] text-white/70 uppercase">
          3 produtores
        </span>
      </CardHeader>

      <Separator />

      <CardContent className="space-y-3 p-4">
        {PRODUCERS.map((producer) => (
          <div
            key={producer.name}
            className="border-border/60 rounded-lg border p-3 space-y-2"
            data-testid="ginte-agro-multi-produtor-card"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-foreground/90 text-sm font-semibold">{producer.name}</p>
              <span className="border-primary/30 bg-primary/5 text-primary inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 font-mono text-[0.6rem] tracking-[0.1em]">
                {producer.ie}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-muted-foreground font-mono text-xs tabular-nums">
                {producer.cpfMasked}
              </p>
              <p className="text-muted-foreground/60 font-mono text-[0.6rem] tracking-[0.1em]">
                {producer.nfeCount}
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
