import localFont from 'next/font/local';

/* Sora and Work Sans, served from the repo (OFL, latin subset) so a deploy
   needs no font fetch. Shared by the LeadForm landing and the corporate site;
   the `lf-` styles read them through these two variables. */
export const sora = localFont({
  src: './Sora.woff2',
  variable: '--font-lf-sora',
  weight: '100 800',
  display: 'swap',
});

export const workSans = localFont({
  src: './WorkSans.woff2',
  variable: '--font-lf-work-sans',
  weight: '100 900',
  display: 'swap',
});
