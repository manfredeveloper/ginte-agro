export const features = [
  {
    number: '01',
    title: 'Agro fiscal · Cooperativas',
    description:
      'Cadastre vários produtores rurais e emita notas fiscais independentes de forma simples, com total controle das emissões por inscrição.',
  },
  {
    number: '02',
    title: 'Controle de Vendas',
    description:
      'Emita documentos fiscais em um clique. Envie orçamentos inteligentes pelo WhatsApp e controle pedidos de venda e ordens de serviço.',
  },
  {
    number: '03',
    title: 'Gestão inteligente',
    description:
      'Dashboard interativa com gráficos e relatórios fáceis de interpretar. Veja safra, faturamento, estoque e fluxo de caixa em tempo real.',
  },
  {
    number: '04',
    title: 'IMendes · tributação automática',
    description:
      'O sistema identifica e corrige automaticamente tributações incorretas, garantindo agilidade e padronização na emissão fiscal.',
  },
  {
    number: '05',
    title: 'Soluções integradas',
    description:
      'Assinador digital, averbação, boleto, WhatsApp, lote, contrato e inscrição estadual múltipla. Conjunto completo de adicionais nativos.',
  },
  {
    number: '06',
    title: 'Promoções e combos',
    description:
      'Crie promoções diretamente no sistema, com combos e descontos especiais integrados aos controles fiscais e financeiros para gestão precisa.',
  },
] as const;

export type GinteAgroFeature = (typeof features)[number];
export type GinteAgroFeatureNumber = GinteAgroFeature['number'];
