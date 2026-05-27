import Link from 'next/link';
import { Menu } from 'lucide-react';

import { LogoMark } from '@/components/shared/logo';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { ginteAgroConfig } from '@/config/ginte-agro';
import { siteConfig } from '@/config/site';

const NAV_LINKS = [
  { id: 'modulos', href: '#modulos', label: 'Módulos' },
  { id: 'pdv', href: '#pdv', label: 'Fiscal' },
  { id: 'delivery', href: '#delivery', label: 'Produção' },
  { id: 'recursos', href: '#recursos', label: 'Recursos' },
  { id: 'integracoes', href: '#integracoes', label: 'Integrações' },
  { id: 'perguntas-frequentes', href: '#perguntas-frequentes', label: 'Perguntas' },
] as const;

export function GinteAgroHeader() {
  return (
    <header
      className="border-border/40 bg-background/85 supports-backdrop-filter:bg-background/70 sticky top-0 z-40 border-b py-4 backdrop-blur-xl"
      data-testid="ginte-agro-header"
    >
      <div className="container mx-auto flex items-center justify-between gap-6 px-4">
        <Link
          href="/ginte-agro"
          className="flex shrink-0 items-center gap-3"
          aria-label={`${siteConfig.name} Agro, página inicial`}
          data-testid="ginte-agro-header-logo"
        >
          <LogoMark />
          <span className="text-muted-foreground hidden font-mono text-[0.65rem] tracking-[0.25em] uppercase sm:inline">
            Agro
          </span>
        </Link>

        <nav
          aria-label="Navegação da landing"
          className="hidden flex-1 items-center justify-center gap-7 text-sm font-medium lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className="text-muted-foreground hover:text-foreground focus-visible:text-foreground focus-visible:ring-primary/40 -mx-1 rounded px-1 transition-colors focus:outline-none focus-visible:ring-2"
              data-testid={`ginte-agro-header-nav-${link.id}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild>
            <Link
              href={ginteAgroConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="ginte-agro-header-cta-whatsapp"
            >
              Falar com especialista
            </Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Button asChild size="sm">
            <Link
              href={ginteAgroConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="ginte-agro-header-cta-whatsapp-mobile"
            >
              Falar agora
            </Link>
          </Button>
          <Sheet>
            <SheetTrigger
              className="border-border/60 hover:bg-accent inline-flex size-10 items-center justify-center rounded-md border"
              aria-label="Abrir menu"
              data-testid="ginte-agro-header-sheet-trigger"
            >
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-border/60">
              <SheetHeader className="border-border/60 border-b">
                <SheetTitle className="flex items-center gap-3">
                  <LogoMark />
                  <span className="text-muted-foreground font-mono text-[0.65rem] tracking-[0.25em] uppercase">
                    Agro
                  </span>
                </SheetTitle>
                <SheetDescription className="sr-only">Menu da landing Ginte Agro</SheetDescription>
              </SheetHeader>
              <nav
                aria-label="Navegação móvel"
                className="flex flex-col gap-2 px-4 text-2xl font-semibold tracking-[-0.02em]"
              >
                {NAV_LINKS.map((link) => (
                  <SheetClose asChild key={link.id}>
                    <Link
                      href={link.href}
                      className="hover:text-primary focus-visible:text-primary focus-visible:ring-primary/40 -mx-2 rounded-lg p-2 transition-colors focus:outline-none focus-visible:ring-2"
                      data-testid={`ginte-agro-header-mobile-nav-${link.id}`}
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <SheetFooter className="border-border/60 gap-3 border-t">
                <SheetClose asChild>
                  <Button asChild className="w-full">
                    <Link
                      href={ginteAgroConfig.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="ginte-agro-header-mobile-cta-whatsapp"
                    >
                      Falar com especialista
                    </Link>
                  </Button>
                </SheetClose>
                <Separator />
                <SheetClose asChild>
                  <Link
                    href={ginteAgroConfig.emailHref}
                    className="text-muted-foreground hover:text-foreground text-center font-mono text-xs tracking-[0.2em] uppercase transition-colors"
                    data-testid="ginte-agro-header-mobile-cta-email"
                  >
                    {ginteAgroConfig.email}
                  </Link>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
