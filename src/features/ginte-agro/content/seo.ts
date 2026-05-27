import type { Metadata } from 'next';

import { siteConfig } from '@/config/site';

const title = 'Ginte Agro · Sistema de gestão fiscal, financeira e produção para o produtor rural';
const description =
  'Sistema de gestão para produtores rurais, cooperativas e agroindústrias: documentos fiscais (NFe/NFCe/NFSe), Livro Caixa Digital, controle de produção, cadastro de imóvel rural, financeiro e dashboards. Suporte em português.';
const canonical = '/ginte-agro';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical,
  },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: canonical,
    title,
    description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
};
