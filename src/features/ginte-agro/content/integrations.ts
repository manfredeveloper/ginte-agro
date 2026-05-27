export const integrations = [
  {
    id: 'imendes',
    name: 'IMendes',
    description: 'Correção tributária automática.',
    status: 'active',
  },
  {
    id: 'assinador',
    name: 'Assinador Digital',
    description: 'Documentos assinados pelo sistema.',
    status: 'active',
  },
  {
    id: 'averbacao',
    name: 'Averbação',
    description: 'Referências fiscais sem duplicidade.',
    status: 'active',
  },
  {
    id: 'boleto',
    name: 'Boleto bancário',
    description: 'Emissão integrada com principais bancos.',
    status: 'active',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    description: 'Envio fiscal e confirmações pelo sistema.',
    status: 'active',
  },
  {
    id: 'contrato',
    name: 'Contrato',
    description: 'Faturamento recorrente automatizado.',
    status: 'active',
  },
] as const;

export type GinteAgroIntegration = (typeof integrations)[number];
export type GinteAgroIntegrationId = GinteAgroIntegration['id'];
export type GinteAgroIntegrationStatus = GinteAgroIntegration['status'];
