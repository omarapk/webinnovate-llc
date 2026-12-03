import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Logo } from '@/components/logo';
import { appHref, apps } from '@/data/apps';
import { home } from '@/data/home';
import { site } from '@/data/site';

const CONTACTS = [
  { href: `mailto:${site.email}`, label: `Email ${site.brand}`, icon: Mail },
  { href: site.whatsapp.url, label: `${site.brand} on WhatsApp`, icon: MessageCircle },
  { href: site.phone.url, label: `Call ${site.phone.display}`, icon: Phone },
] as const;

const LINK = 'text-[14.5px] text-white/60 transition hover:text-white';

/** Studio footer: dark grid band, brand column and three link columns. */
export function Footer() {
  const { footer } = home;

  return (
    <footer className="lf lf-grid-dark relative overflow-hidden text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -start-32 size-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(229,18,125,0.18),transparent)] blur-2xl"
      />

      <div className="lf-container relative grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-4">
          <Logo onDark />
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
        </div>

        <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
          <div>
            <h2 className="font-lf-title text-[15px] font-semibold text-white">{footer.references}</h2>
            <ul className="mt-5 space-y-3">
              {apps.map((app) => {
                const icon = (
                  <Image
                    src={app.icon}
                    alt=""
                    aria-hidden="true"
                    width={20}
                    height={20}
                    className="size-5 rounded-[6px]"
                  />
                );

                return (
                  <li key={app.slug}>
                    {app.page ? (
                      <Link href={app.page} className={`inline-flex items-center gap-2.5 ${LINK}`}>
                        {icon}
                        {app.displayName}
                      </Link>
                    ) : (
                      <a href={appHref(app)} rel="noopener" className={`inline-flex items-center gap-2.5 ${LINK}`}>
                        {icon}
                        {app.displayName}
                        <ArrowUpRight className="size-3.5 shrink-0" />
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {[footer.company, footer.legal].map((column) => (
            <div key={column.title}>
              <h2 className="font-lf-title text-[15px] font-semibold text-white">{column.title}</h2>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={LINK}>
                      {link.label}
                    </Link>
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
            © {new Date().getFullYear()} {site.company}. {footer.rights}
          </span>
          <address className="not-italic">{site.address.full}</address>
        </div>
      </div>
    </footer>
  );
}
