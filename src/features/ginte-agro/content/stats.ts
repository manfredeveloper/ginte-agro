export const stats = [
  { value: 'PF/PJ', label: 'Livro caixa, Simples, Real e Presumido' },
  { value: 'XML', label: 'Entrada automática de notas' },
  { value: '+5', label: 'Adicionais nativos' },
  { value: 'BR', label: 'Suporte em português' },
] as const;

export type GinteAgroStat = (typeof stats)[number];
