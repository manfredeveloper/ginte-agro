export const faq = [
  {
    id: 'q1',
    question: 'Como cadastro vários produtores em uma cooperativa?',
    answer:
      'Com o módulo Agro fiscal você cadastra múltiplos produtores rurais e emite notas fiscais independentes para cada um, com controle separado por inscrição. Ideal para cooperativas e agroindústrias que centralizam a emissão de vários terceiros.',
  },
  {
    id: 'q2',
    question: 'O Livro Caixa Digital atende qual regime tributário?',
    answer:
      'Funciona para Pessoa Física (CPF), Lucro Real e Lucro Presumido. Integrado à entrada de XML da Receita Federal, dispensa lançamento manual e gera os relatórios exigidos pela legislação.',
  },
  {
    id: 'q3',
    question: 'Como funciona o controle de produção?',
    answer:
      'O sistema acompanha a entrada da matéria-prima, transformação e saída do produto acabado. Vincula notas fiscais, lotes e custos por etapa, com etiquetas personalizadas para rastreabilidade.',
  },
  {
    id: 'q4',
    question: 'Quais documentos fiscais o sistema emite?',
    answer:
      'NFe, NFCe e NFSe + carta de correção + entrada de mercadorias via XML. Integração com a Receita Federal e com as prefeituras de todo o Brasil. A IMendes corrige tributações incorretas antes da emissão.',
  },
  {
    id: 'q5',
    question: 'Como o contador acessa as notas da empresa?',
    answer:
      'Pelo Painel do Contador: ele recebe todos os documentos da empresa de forma imediata e gratuita, direto pela plataforma. Sem envio de planilha por e-mail, fechamento mensal cai de dias para horas.',
  },
  {
    id: 'q6',
    question: 'Posso gerir múltiplas inscrições estaduais?',
    answer:
      'Sim. O sistema permite gerenciar múltiplas inscrições estaduais, garantindo emissão fiscal e controle separados por estabelecimento ou filial. Útil para produtores com propriedade em mais de um estado.',
  },
] as const;

export type GinteAgroFaqItem = (typeof faq)[number];
