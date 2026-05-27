export const modules = [
  {
    number: '01',
    title: 'Documentos fiscais',
    description:
      'NFe, NFCe e NFSe integradas com Receita Federal e prefeituras de todo o Brasil. Entrada de notas via XML, automática e sem digitação.',
  },
  {
    number: '02',
    title: 'Controle fiscal e tributário',
    description:
      'Livro Caixa Digital desenvolvido para Pessoa Física (CPF), Lucro Real e Lucro Presumido. Chega de papel acumulado e planilha paralela.',
  },
  {
    number: '03',
    title: 'Painel do Contador',
    description:
      'Seu contador recebe todos os documentos da empresa de forma imediata e gratuita, direto pela plataforma. Sem envio de planilha por e-mail.',
  },
  {
    number: '04',
    title: 'Cadastro de imóvel rural',
    description:
      'Cadastre e gerencie imóveis rurais e proprietários com facilidade. Tudo separado por talhão, propriedade ou produtor.',
  },
  {
    number: '05',
    title: 'Controle financeiro',
    description:
      'Contas a pagar e receber, orçamentos, conciliação bancária e emissão de boletos integrados com os principais bancos homologados.',
  },
  {
    number: '06',
    title: 'Controle de estoque e produção',
    description:
      'Apuração automática via entradas e saídas fiscais, controle da matéria-prima até o produto acabado, emissão de etiquetas e curva ABC.',
  },
] as const;

export type GinteAgroModule = (typeof modules)[number];
export type GinteAgroModuleNumber = GinteAgroModule['number'];
