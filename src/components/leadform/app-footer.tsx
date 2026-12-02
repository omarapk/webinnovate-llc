import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { leadform } from '@/data/leadform';
import { site } from '@/data/site';

const CONTACTS = [
  { href: `mailto:${leadform.supportEmail}`, label: `Email ${leadform.displayName} support`, icon: Mail },
  { href: leadform.whatsappUrl, label: `${leadform.displayName} on WhatsApp`, icon: MessageCircle },
  { href: leadform.supportPhone.url, label: `Call ${leadform.supportPhone.display}`, icon: Phone },
] as const;

/** LeadForm's footer: dark grid band, brand column and three link columns. */
export function AppFooter() {
  const { footer } = leadform;

  return (
    <footer className="lf-grid-dark relative overflow-hidden text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-32 size-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(229,18,125,0.18),transparent)] blur-2xl"
      />

      <div className="lf-container relative grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-5">
          <Link href={`/${leadform.slug}`} className="inline-flex items-center gap-2.5">
            <Image
              src={leadform.icon}
              alt=""
              aria-hidden="true"
              width={40}
              height={40}
              className="size-9 rounded-[10px]"
            />
            <span className="font-lf-title text-[19px] font-bold tracking-tight text-white">
              {leadform.displayName}
            </span>
          </Link>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/60">{footer.description}</p>
          <div className="mt-7 flex items-center gap-3">
            {CONTACTS.map(({ href, label, icon: Icon }) => (
              <a
                key={href}
                href={href}
                rel="noopener"
                aria-label={label}
                className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-lf-lilac hover:text-lf-lilac"
              >
                <Icon className="size-[18px]" />
              </a>
            ))}
          </div>
          <p className="mt-5 text-[13.5px] text-white/45">{footer.liveChat}</p>
        </div>

        <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
          {footer.columns.map((column) => (
            <div key={column.title}>
              <h2 className="font-lf-title text-[15px] font-semibold text-white">{column.title}</h2>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith('/') ? (
                      <Link
                        href={link.href}
                        className="text-[14.5px] text-white/60 transition hover:text-white"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        rel="noopener"
                        className="inline-flex items-center gap-1 text-[14.5px] text-white/60 transition hover:text-white"
                      >
                        {link.label}
                        <ArrowUpRight className="size-3.5" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="lf-container flex flex-col items-start justify-between gap-3 py-6 text-[13px] text-white/45 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {leadform.name}, built by{' '}
            <Link href="/" className="text-white/60 transition hover:text-white">
              {site.company}
            </Link>
            .
          </span>
          <span>{leadform.tag} for Shopify</span>
        </div>
      </div>
    </footer>
  );
}
