import { Reveal, RevealGroup } from '@/components/reveal';

export function SectionHeading({
  eyebrow,
  title,
  accent,
  subtitle,
  align = 'center',
  dark = false,
  className = '',
}: {
  eyebrow: string;
  title: string;
  /** Second part of the title, set in the brand gradient. */
  accent?: string;
  subtitle?: string;
  align?: 'center' | 'start';
  dark?: boolean;
  className?: string;
}) {
  const centered = align === 'center';

  return (
    <RevealGroup className={`${centered ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      <Reveal>
        <span className={`lf-eyebrow ${dark ? 'lf-eyebrow-dark' : ''}`}>{eyebrow}</span>
      </Reveal>
      <Reveal
        as="h2"
        className={`mt-5 text-[32px] font-bold text-balance sm:text-[42px] lg:text-[50px] ${
          dark ? 'text-white' : ''
        }`}
      >
        {title}
        {accent ? (
          <>
            {' '}
            <span className={dark ? 'lf-text-gradient-light' : 'lf-text-gradient'}>{accent}</span>
          </>
        ) : null}
      </Reveal>
      {subtitle ? (
        <Reveal
          as="p"
          className={`mt-5 max-w-2xl text-[17px] text-pretty sm:text-lg ${centered ? 'mx-auto' : ''} ${
            dark ? 'text-white/65' : 'text-lf-muted'
          }`}
        >
          {subtitle}
        </Reveal>
      ) : null}
    </RevealGroup>
  );
}
