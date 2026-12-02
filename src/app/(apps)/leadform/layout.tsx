import localFont from 'next/font/local';

import { AppFooter } from '@/components/leadform/app-footer';
import { AppHeader } from '@/components/leadform/app-header';

// Served from the repo (OFL, latin subset) so a deploy needs no font fetch.
const sora = localFont({
  src: './fonts/Sora.woff2',
  variable: '--font-lf-sora',
  weight: '100 800',
  display: 'swap',
});

const workSans = localFont({
  src: './fonts/WorkSans.woff2',
  variable: '--font-lf-work-sans',
  weight: '100 900',
  display: 'swap',
});

export default function LeadformLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`lf ${sora.variable} ${workSans.variable}`}>
      <AppHeader />
      <main id="main">{children}</main>
      <AppFooter />
    </div>
  );
}
