import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { sora, workSans } from '@/fonts';

/* The font variables sit on the wrapper so the header, the footer and the
   homepage can wear the `lf` styles while the inner pages keep their own. */
export default function CorporateLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${sora.variable} ${workSans.variable}`}>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
