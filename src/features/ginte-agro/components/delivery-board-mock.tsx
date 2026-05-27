import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

type Order = {
  id: string;
  customer: string;
  amount: string;
};

const COLUMNS: ReadonlyArray<{
  id: 'materia-prima' | 'transformacao' | 'acabado' | 'vendido';
  label: string;
  count: number;
  tone: 'neutral' | 'success' | 'warning' | 'muted';
  orders: ReadonlyArray<Order>;
}> = [
  {
    id: 'materia-prima',
    label: 'Matéria-prima',
    count: 6,
    tone: 'neutral',
    orders: [
      { id: 'L240', customer: 'Café tipo 2 · cereja descascada', amount: '2.400 kg' },
      { id: 'L241', customer: 'Milho · safra 2025/2', amount: '8.500 kg' },
    ],
  },
  {
    id: 'transformacao',
    label: 'Em transformação',
    count: 4,
    tone: 'warning',
    orders: [
      { id: 'L242', customer: 'Café · torrefação especial', amount: '1.800 kg' },
      { id: 'L243', customer: 'Farinha de mandioca', amount: '4.200 kg' },
    ],
  },
  {
    id: 'acabado',
    label: 'Acabado',
    count: 9,
    tone: 'success',
    orders: [
      { id: 'L244', customer: 'Café 250g · 3.200 pacotes', amount: '800 kg' },
      { id: 'L245', customer: 'Mel envasado · 600 potes', amount: '300 kg' },
    ],
  },
  {
    id: 'vendido',
    label: 'Vendido',
    count: 12,
    tone: 'muted',
    orders: [
      { id: 'L246', customer: 'Cooperativa Aurora · NFe 8421', amount: 'R$ 14.820' },
      { id: 'L247', customer: 'Distribuidora Vale · NFe 8419', amount: 'R$ 6.350' },
    ],
  },
];

const TONE_CLASSES: Record<(typeof COLUMNS)[number]['tone'], string> = {
  neutral: 'bg-foreground/10 text-foreground/80 border-foreground/20',
  success: 'bg-primary/15 text-primary border-primary/30',
  warning: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
  muted: 'bg-muted text-muted-foreground border-border/60',
};

export function DeliveryBoardMock() {
  return (
    <Card
      className="bg-card/80 supports-backdrop-filter:bg-card/60 gap-0 overflow-hidden p-0 backdrop-blur-sm"
      data-testid="ginte-agro-delivery-mock"
    >
      <CardHeader className="from-primary to-primary/85 flex flex-row items-center gap-3 bg-linear-to-r px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
        </div>
        <span className="font-mono text-xs tracking-[0.15em] text-white/90 uppercase">
          Painel de Produção
        </span>
        <span className="ml-auto font-mono text-[0.65rem] tracking-[0.2em] text-white/70 uppercase">
          31 lotes ativos
        </span>
      </CardHeader>

      <Separator />

      <CardContent className="p-4">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {COLUMNS.map((column) => (
            <div key={column.id} className="space-y-2">
              <div
                className={`${TONE_CLASSES[column.tone]} flex items-center justify-between rounded-md border px-2.5 py-1.5 font-mono text-[0.6rem] tracking-[0.15em] uppercase`}
              >
                <span>{column.label}</span>
                <span className="bg-background/60 text-foreground/80 rounded-full px-2 py-0.5 tabular-nums">
                  {column.count}
                </span>
              </div>
              <ul className="space-y-1.5">
                {column.orders.map((order) => (
                  <li
                    key={order.id}
                    className="border-border/60 bg-card/60 space-y-1.5 rounded-md border p-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-foreground/90 font-mono text-[0.7rem] font-semibold tabular-nums">
                        #{order.id}
                      </span>
                      <span className="text-muted-foreground/60 inline-flex gap-0.5">
                        <span className="size-1 rounded-full bg-current" />
                        <span className="size-1 rounded-full bg-current" />
                        <span className="size-1 rounded-full bg-current" />
                      </span>
                    </div>
                    <p className="text-muted-foreground/80 line-clamp-1 text-[0.65rem]">
                      {order.customer}
                    </p>
                    <p className="text-foreground/90 font-mono text-[0.65rem] font-semibold tabular-nums">
                      {order.amount}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
