// A landing /ginte-agro vive neste domínio. CTAs apontam para o WhatsApp
// comercial (consultoria/venda assistida). Não há signup público do produto
// fora do contato direto com o time.
const WHATSAPP_NUMBER = '551730422260';
const WHATSAPP_TEXT = 'Olá, quero conhecer o Ginte Agro';

export const ginteAgroConfig = {
  phone: '(17) 3042-2260',
  phoneHref: 'tel:+551730422260',
  email: 'contato@ginte.com.br',
  emailHref: 'mailto:contato@ginte.com.br',
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`,
  whatsappLeadText: WHATSAPP_TEXT,
  contactUrl: '/contato',
} as const;

export type GinteAgroConfig = typeof ginteAgroConfig;
