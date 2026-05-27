import {
  GinteAgroCta,
  GinteAgroDashboardPreview,
  GinteAgroFaq,
  GinteAgroFeatures,
  GinteAgroHero,
  GinteAgroLivroCaixaPreview,
  GinteAgroModules,
  GinteAgroMultiProdutorPreview,
  GinteAgroStats,
  GinteAgroTestimonials,
} from '@/features/ginte-agro';
import {
  breadcrumbLd,
  faqPageLd,
  softwareApplicationLd,
} from '@/features/ginte-agro/content/jsonld';

export { metadata } from '@/features/ginte-agro/content/seo';

export default function GinteAgroPage() {
  return <GinteAgroLandingShell />;
}

async function GinteAgroLandingShell() {
  'use cache';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd()) }}
      />
      <GinteAgroHero />
      <GinteAgroStats />
      <GinteAgroModules />
      <GinteAgroLivroCaixaPreview />
      <GinteAgroMultiProdutorPreview />
      <GinteAgroFeatures />
      <GinteAgroDashboardPreview />
      <GinteAgroTestimonials />
      <GinteAgroFaq />
      <GinteAgroCta />
    </>
  );
}
