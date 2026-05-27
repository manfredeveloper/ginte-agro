import Link from 'next/link';

import { LogoMark } from '@/components/shared/logo';
import { ThemeSelect } from '@/components/shared/theme-select';
import { Separator } from '@/components/ui/separator';
import { ginteAgroConfig } from '@/config/ginte-agro';
import { siteConfig } from '@/config/site';

const PRODUTO_LINKS = [
  { href: '#modulos', label: 'Módulos' },
  { href: '#pdv', label: 'Fiscal' },
  { href: '#delivery', label: 'Produção' },
  { href: '#recursos', label: 'Recursos' },
  { href: '#integracoes', label: 'Integrações' },
  { href: '#perguntas-frequentes', label: 'FAQ' },
] as const;

const LEGAL_LINKS = [
  { href: '/termos-de-uso', label: 'Termos de uso' },
  { href: '/politicas-de-privacidade', label: 'Privacidade' },
  { href: '/seguranca', label: 'Segurança' },
] as const;

const CURRENT_YEAR = new Date().getFullYear();

export function GinteAgroFooter() {
  return (
    <footer className="border-border/60 mt-32 border-t" data-testid="ginte-agro-footer">
      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <Link href="/ginte-agro" aria-label={`${siteConfig.name} Agro`}>
              <LogoMark />
            </Link>
            <p className="text-muted-foreground max-w-xs text-sm/relaxed">
              Gestão completa para produtores rurais, cooperativas e agroindústrias. Do plantio à
              nota fiscal.
            </p>
            <p className="text-muted-foreground/80 font-mono text-xs tracking-[0.2em] uppercase">
              CNPJ 56.882.850/0001-15
            </p>
          </div>

          <FooterColumn title="Produto">
            {PRODUTO_LINKS.map((link) => (
              <FooterLink key={link.href} href={link.href}>
                {link.label}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Contato">
            <FooterLink
              href={ginteAgroConfig.whatsappUrl}
              external
              testId="ginte-agro-footer-cta-whatsapp"
            >
              Falar no WhatsApp
            </FooterLink>
            <FooterLink href={ginteAgroConfig.emailHref} testId="ginte-agro-footer-cta-email">
              {ginteAgroConfig.email}
            </FooterLink>
            <FooterLink href={ginteAgroConfig.phoneHref} testId="ginte-agro-footer-cta-phone">
              {ginteAgroConfig.phone}
            </FooterLink>
            <FooterLink href={ginteAgroConfig.contactUrl} testId="ginte-agro-footer-cta-contato">
              Formulário de contato
            </FooterLink>
          </FooterColumn>

          <FooterColumn title="Legal">
            {LEGAL_LINKS.map((link) => (
              <FooterLink key={link.href} href={link.href}>
                {link.label}
              </FooterLink>
            ))}
          </FooterColumn>
        </div>

        <Separator className="mt-16" />

        <div className="text-muted-foreground mt-6 flex flex-col gap-6 text-xs md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-4">
            <span className="font-mono">
              Av. Carlos Glerian, 160 · Res. Montebelo · Valentim Gentil/SP · 15520-000
            </span>
            <Link
              href={ginteAgroConfig.emailHref}
              className="hover:text-foreground transition-colors"
            >
              {ginteAgroConfig.email}
            </Link>
            <Link
              href={ginteAgroConfig.phoneHref}
              className="hover:text-foreground transition-colors"
            >
              {ginteAgroConfig.phone}
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <ThemeSelect />
          </div>
        </div>

        <p className="text-muted-foreground/80 mt-6 font-mono text-xs tracking-[0.2em] uppercase">
          © {CURRENT_YEAR} {siteConfig.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-muted-foreground/80 font-mono text-[0.65rem] tracking-[0.25em] uppercase">
        {title}
      </p>
      <ul className="flex flex-col gap-2 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
  external,
  testId,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  testId?: string;
}) {
  const externalProps = external
    ? { target: '_blank', rel: 'noopener noreferrer' as const }
    : undefined;
  return (
    <li>
      <Link
        href={href}
        className="text-muted-foreground hover:text-foreground transition-colors"
        data-testid={testId}
        {...externalProps}
      >
        {children}
      </Link>
    </li>
  );
}
