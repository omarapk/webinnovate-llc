'use client';

import { ArrowRight, Menu, MessageCircle, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { Logo } from '@/components/logo';
import { ScrollProgress } from '@/components/scroll-progress';
import { home } from '@/data/home';

/** Distance below the top at which a section counts as "current". */
const ACTIVE_OFFSET = 120;

/**
 * Studio header. Every entry points at a band of the homepage, so the menu
 * doubles as its table of contents and marks the band being read. On the
 * homepage it floats transparent over the dark hero and turns white once the
 * page scrolls; the other pages have no dark band to sit on, so there it stays
 * white and reserves its own height.
 */
export function Header() {
  const pathname = usePathname();
  const onHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const { links, cta, secondary } = home.nav;

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 24);

      if (!onHome) {
        setActiveSection(null);
        return;
      }

      const line = window.scrollY + ACTIVE_OFFSET;
      let current: string | null = null;

      for (const { section } of links) {
        const element = document.getElementById(section);
        if (element && element.getBoundingClientRect().top + window.scrollY <= line) {
          current = section;
        }
      }

      setActiveSection(current);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [onHome, links]);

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

  const solid = scrolled || !onHome;
  const light = solid || open;

  return (
    <>
      <header
        className={`lf fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
          solid
            ? 'bg-white/85 shadow-[0_1px_0_rgba(22,11,48,0.07)] backdrop-blur-xl'
            : open
              ? 'bg-white'
              : 'bg-transparent'
        }`}
      >
        {solid ? <ScrollProgress className="lf-bg-gradient" /> : null}

        <div className="lf-container flex h-[72px] items-center justify-between gap-6 lg:h-[84px]">
          <Logo className="shrink-0" onDark={!light} onClick={() => setOpen(false)} />

          <nav aria-label="Sections" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {links.map((link) => {
                const active = link.section === activeSection;

                return (
                  <li key={link.section}>
                    <Link
                      href={`/#${link.section}`}
                      aria-current={active ? 'true' : undefined}
                      className={`rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                        light
                          ? active
                            ? 'bg-lf-smoke-2 text-lf-ink'
                            : 'text-lf-ink/75 hover:bg-lf-smoke-2 hover:text-lf-ink'
                          : active
                            ? 'bg-white/10 text-white'
                            : 'text-white/75 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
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
              <MessageCircle className="size-4 shrink-0" />
              {secondary.label}
            </a>
            <Link
              href={cta.href}
              className="lf-btn lf-btn-primary hidden !px-5 !py-3 !text-[14px] sm:inline-flex"
            >
              {cta.label}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="site-mobile-menu"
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
          id="site-mobile-menu"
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
                <li key={link.section}>
                  <Link
                    href={`/#${link.section}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 font-lf-title text-[17px] font-semibold text-lf-ink"
                  >
                    {link.label}
                    <ArrowRight className="size-4 text-lf-violet rtl:rotate-180" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={cta.href} onClick={() => setOpen(false)} className="lf-btn lf-btn-primary mt-6 w-full">
              {cta.label}
            </Link>
            <a href={secondary.href} rel="noopener" className="lf-btn lf-btn-outline mt-3 w-full">
              <MessageCircle className="size-4 shrink-0" />
              {secondary.label}
            </a>
          </div>
        </div>
      </header>

      {onHome ? null : <div className="h-[72px] lg:h-[84px]" aria-hidden="true" />}
    </>
  );
}
