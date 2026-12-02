'use client';

import { ArrowRight, Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { ScrollProgress } from '@/components/scroll-progress';
import { leadform } from '@/data/leadform';

const HOME = `/${leadform.slug}`;

/**
 * LeadForm's own header. On the landing it floats transparent over the dark
 * hero and turns white once the page scrolls; the legal pages have no dark
 * band to sit on, so there it stays white and reserves its own height.
 */
export function AppHeader() {
  const pathname = usePathname();
  const overHero = pathname === HOME;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  const solid = scrolled || !overHero;
  const light = solid || open;
  const { links, cta, secondary } = leadform.nav;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
          solid
            ? 'bg-white/85 shadow-[0_1px_0_rgba(22,11,48,0.07)] backdrop-blur-xl'
            : open
              ? 'bg-white'
              : 'bg-transparent'
        }`}
      >
        {solid ? <ScrollProgress className="lf-bg-gradient" /> : null}

        <div className="lf-container flex h-[72px] items-center justify-between gap-6 lg:h-[84px]">
          <Link href={HOME} className="flex shrink-0 items-center gap-2.5" onClick={() => setOpen(false)}>
            <Image
              src={leadform.icon}
              alt=""
              aria-hidden="true"
              width={40}
              height={40}
              className="size-9 rounded-[10px] shadow-[0_6px_16px_-6px_rgba(182,31,196,0.7)]"
              priority
            />
            <span
              className={`font-lf-title text-[19px] font-bold tracking-tight transition-colors ${
                light ? 'text-lf-ink' : 'text-white'
              }`}
            >
              {leadform.displayName}
            </span>
          </Link>

          <nav aria-label="Sections" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={`${HOME}${link.href}`}
                    className={`rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                      light
                        ? 'text-lf-ink/75 hover:bg-lf-smoke-2 hover:text-lf-ink'
                        : 'text-white/75 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={secondary.href}
              rel="noopener"
              className={`lf-btn hidden !px-5 !py-3 !text-[14px] xl:inline-flex ${
                light ? 'lf-btn-outline' : 'lf-btn-ghost-dark'
              }`}
            >
              {secondary.label}
            </a>
            <a
              href={cta.href}
              rel="noopener"
              className="lf-btn lf-btn-primary hidden !px-5 !py-3 !text-[14px] sm:inline-flex"
            >
              {cta.label}
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="lf-mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className={`inline-flex size-11 items-center justify-center rounded-full border transition-colors lg:hidden ${
                light
                  ? 'border-lf-line text-lf-ink hover:bg-lf-smoke-2'
                  : 'border-white/20 text-white hover:bg-white/10'
              }`}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        <div
          id="lf-mobile-menu"
          className={`fixed inset-0 top-[72px] z-40 lg:hidden ${open ? '' : 'pointer-events-none'}`}
          aria-hidden={!open}
          inert={!open}
        >
          <div
            className={`absolute inset-0 bg-lf-ink/40 transition-opacity duration-300 ${
              open ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={() => setOpen(false)}
          />
          <div
            className={`absolute inset-x-0 top-0 origin-top border-t border-lf-line bg-white px-5 pb-8 pt-4 shadow-lf-card-lg transition-all duration-300 ${
              open ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0'
            }`}
          >
            <ul className="divide-y divide-lf-line">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={`${HOME}${link.href}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 font-lf-title text-[17px] font-semibold text-lf-ink"
                  >
                    {link.label}
                    <ArrowRight className="size-4 text-lf-violet rtl:rotate-180" />
                  </Link>
                </li>
              ))}
            </ul>
            <a href={cta.href} rel="noopener" className="lf-btn lf-btn-primary mt-6 w-full">
              {cta.label}
            </a>
            <a href={secondary.href} rel="noopener" className="lf-btn lf-btn-outline mt-3 w-full">
              {secondary.label}
            </a>
          </div>
        </div>
      </header>

      {overHero ? null : <div className="h-[72px] lg:h-[84px]" aria-hidden="true" />}
    </>
  );
}
