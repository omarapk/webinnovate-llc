import { AppFooter } from '@/components/leadform/app-footer';
import { AppHeader } from '@/components/leadform/app-header';
import { sora, workSans } from '@/fonts';

export default function LeadformLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`lf ${sora.variable} ${workSans.variable}`}>
      <AppHeader />
      <main id="main">{children}</main>
      <AppFooter />
    </div>
  );
}
