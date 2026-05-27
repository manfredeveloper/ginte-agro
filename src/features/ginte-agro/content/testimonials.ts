// TODO: substituir por depoimentos reais quando disponíveis. Placeholders
// plausíveis para produtor rural, cooperativas, agroindústrias e
// agronegócio em geral.
export const testimonials = [
  {
    id: 'jose-cafe',
    quote:
      'O Painel do Contador acabou com o vai-e-vem de planilha. Meu contador acessa tudo direto, e o fechamento mensal caiu de uma semana pra duas horas.',
    name: 'José Bertolazzi',
    company: 'Sítio Bertolazzi · Café',
  },
  {
    id: 'cooperativa-aurora',
    quote:
      'Cadastramos os 80 produtores cooperados na plataforma. Cada um emite a própria nota, e a cooperativa centraliza fiscal sem misturar inscrição.',
    name: 'Roberta Saito',
    company: 'Cooperativa Aurora',
  },
  {
    id: 'pecuarista-mt',
    quote:
      'O Livro Caixa Digital me deixou confortável com a Receita. Operação familiar, regime de presumido, tudo controlado sem precisar de ERP de gente grande.',
    name: 'Otávio Rocha',
    company: 'Fazenda Estrela · MT',
  },
  {
    id: 'soja-pr',
    quote:
      'A IMendes corrige a tributação na nota antes de emitir. Não tive mais erro de NCM que me obrigava a refazer carta de correção depois.',
    name: 'Fernanda Klein',
    company: 'Agrícola Klein · PR',
  },
  {
    id: 'cana-go',
    quote:
      'Controle de produção do canavial integrado ao fiscal. Cada lote tem rastreabilidade, etiqueta e custo apurado. Indústria virou linha.',
    name: 'Carlos Eduardo Tavares',
    company: 'Usina Boa Terra · GO',
  },
  {
    id: 'leite-mg',
    quote:
      'Operação leiteira com várias propriedades. O cadastro de imóvel rural separado por talhão me deu visão real de qual fazenda lucra e qual só dá despesa.',
    name: 'Inácio Tavares',
    company: 'Laticínio Tavares · MG',
  },
  {
    id: 'horti-sp',
    quote:
      'Hortifruti com entrega CEASA e venda direta. Emito NFCe pelo celular no balcão e NFe no caminhão do atacado, sem trocar de sistema.',
    name: 'Maria Antonia Lima',
    company: 'Hortifruti Lima · SP',
  },
  {
    id: 'orgs-rs',
    quote:
      'Lote, contrato e averbação resolveram o pesadelo da safra. Cliente compra à termo, recebe ao longo do ano e a nota sai com a referência certa.',
    name: 'Mateus Brünner',
    company: 'Orgânicos Brünner · RS',
  },
  {
    id: 'mel-ba',
    quote:
      'Mel envasado tem rastreabilidade por lote obrigatória pela ANVISA. O sistema vincula cada venda ao lote produzido, com data e validade.',
    name: 'Aline Silva',
    company: 'Apiário Silva · BA',
  },
  {
    id: 'cooperativa-pequeno',
    quote:
      'Cooperativa de pequenos produtores familiares. O Painel do Contador faz a contabilidade compartilhada caber em uma só pessoa, mesmo com 30 cooperados.',
    name: 'Sandra Marin',
    company: 'Coop. Pequenos Vales',
  },
  {
    id: 'avicultura-pr',
    quote:
      'Aviário com integração frigorífica. O controle de produção entra com lote de pintinho e sai com nota de abate, sem ninguém digitar duas vezes.',
    name: 'Júlio Hauer',
    company: 'Hauer Avicultura · PR',
  },
  {
    id: 'cafe-arabica',
    quote:
      'Pequena torrefação, café especial. NFCe pra loja, NFe pra distribuidor e Livro Caixa Digital fechando o ciclo. Antes eu tinha três sistemas pra isso.',
    name: 'Beatriz Romão',
    company: 'Café Arábica do Cerrado',
  },
  {
    id: 'agronegocio-rs',
    quote:
      'Múltiplas inscrições estaduais cobertas pelo sistema. Operação RS + SC sem precisar de dois CNPJs gerenciados em sistemas diferentes.',
    name: 'Luana Krause',
    company: 'Krause Agronegócios',
  },
  {
    id: 'flores-sp',
    quote:
      'Floricultura com venda à vista e contrato mensal de cesta. O contrato gera a nota recorrente automaticamente. Ninguém esquece de faturar.',
    name: 'Helena Pasqualini',
    company: 'Floricultura Pasqualini',
  },
  {
    id: 'mandioca-pa',
    quote:
      'Beneficiamento de mandioca, farinha e tapioca. A produção entra como matéria-prima e sai etiquetada por lote. Auditoria sanitária ficou fácil.',
    name: 'Edivaldo Costa',
    company: 'Farinheira Costa · PA',
  },
] as const;

export type GinteAgroTestimonial = (typeof testimonials)[number];
