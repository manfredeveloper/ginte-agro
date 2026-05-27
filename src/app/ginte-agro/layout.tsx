import { GinteAgroFooter, GinteAgroHeader } from '@/features/ginte-agro';

export default function GinteAgroLandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <GinteAgroHeader />
      <main className="flex-1">{children}</main>
      <GinteAgroFooter />
    </div>
  );
}
