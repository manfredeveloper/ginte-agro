import Image from 'next/image';

import type { GinteAgroIntegrationId } from '@/features/ginte-agro/content/integrations';
import { cn } from '@/lib/ui/cn';

type Props = {
  id: GinteAgroIntegrationId;
  className?: string;
};

type BrandLogo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  variant: 'wide' | 'square' | 'white-on-transparent';
};

const BRAND_LOGOS: Partial<Record<GinteAgroIntegrationId, BrandLogo>> = {
  imendes: {
    src: '/integrations/imendes-white.webp',
    alt: 'IMendes',
    width: 239,
    height: 69,
    variant: 'white-on-transparent',
  },
  whatsapp: {
    src: '/integrations/whatsapp.png',
    alt: 'WhatsApp',
    width: 256,
    height: 256,
    variant: 'square',
  },
};

export function IntegrationGlyph({ id, className }: Props) {
  const logo = BRAND_LOGOS[id];
  if (logo) {
    if (logo.variant === 'square') {
      return (
        <span
          className={cn('inline-flex size-10 items-center justify-center rounded-lg overflow-hidden', className)}
          aria-hidden
        >
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            className="size-full object-cover"
          />
        </span>
      );
    }

    if (logo.variant === 'white-on-transparent') {
      return (
        <span
          className={cn('inline-flex h-10 w-16 items-center justify-center rounded-md px-2 py-1', className)}
          aria-hidden
        >
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            className="size-auto max-h-full max-w-full object-contain"
          />
        </span>
      );
    }

    // wide
    return (
      <span
        className={cn(
          'inline-flex h-10 w-16 items-center justify-center rounded-md bg-white px-2 py-1',
          className
        )}
        aria-hidden
      >
        <Image
          src={logo.src}
          alt={logo.alt}
          width={logo.width}
          height={logo.height}
          className="size-auto max-h-full max-w-full object-contain"
        />
      </span>
    );
  }

  return <TextGlyph id={id} className={className} />;
}

function TextGlyph({ id, className }: Props) {
  switch (id) {
    case 'assinador':
      return (
        <span className={className} aria-hidden>
          <svg viewBox="0 0 40 40" className="size-9">
            <rect x="6" y="6" width="28" height="28" rx="6" fill="oklch(0.58 0.18 270)" />
            <text
              x="20"
              y="25"
              textAnchor="middle"
              fontFamily="ui-monospace, monospace"
              fontWeight="800"
              fontSize="11"
              fill="white"
              letterSpacing="-0.05em"
            >
              SIGN
            </text>
          </svg>
        </span>
      );
    case 'averbacao':
      return (
        <span className={className} aria-hidden>
          <svg viewBox="0 0 40 40" className="size-9">
            <rect x="6" y="6" width="28" height="28" rx="6" fill="oklch(0.62 0.18 60)" />
            <text
              x="20"
              y="25"
              textAnchor="middle"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
              fontWeight="800"
              fontSize="10"
              fill="white"
              letterSpacing="-0.05em"
            >
              AVRB
            </text>
          </svg>
        </span>
      );
    case 'boleto':
      return (
        <span className={className} aria-hidden>
          <svg viewBox="0 0 40 40" className="size-9">
            <rect x="6" y="6" width="28" height="28" rx="6" fill="oklch(0.45 0.15 240)" />
            <g stroke="white" strokeWidth="1.5">
              <line x1="11" y1="13" x2="11" y2="27" />
              <line x1="14" y1="13" x2="14" y2="27" />
              <line x1="18" y1="13" x2="18" y2="27" />
              <line x1="22" y1="13" x2="22" y2="27" strokeWidth="2.5" />
              <line x1="26" y1="13" x2="26" y2="27" />
              <line x1="29" y1="13" x2="29" y2="27" strokeWidth="2" />
            </g>
          </svg>
        </span>
      );
    case 'contrato':
      return (
        <span className={className} aria-hidden>
          <svg viewBox="0 0 40 40" className="size-9">
            <rect x="6" y="6" width="28" height="28" rx="6" className="fill-foreground" fillOpacity="0.85" />
            <text
              x="20"
              y="25"
              textAnchor="middle"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
              fontWeight="800"
              fontSize="11"
              className="fill-background"
              letterSpacing="-0.05em"
            >
              CTR
            </text>
          </svg>
        </span>
      );
    case 'imendes':
    case 'whatsapp':
      return null;
  }
}
