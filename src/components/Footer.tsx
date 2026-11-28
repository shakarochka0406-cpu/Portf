import { ArrowUp } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface FooterProps {
  onNavigateSection: (href: string) => void;
}

export function Footer({ onNavigateSection }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-[#050505] py-14 sm:py-16">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="pb-10 border-b border-white/[0.08] grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl sm:text-3xl text-white tracking-[0.04em]">
              {siteConfig.brand}.
            </p>
            <p className="mt-2 font-mono text-xs tracking-[0.14em] text-[#D5D5D5]">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 font-mono text-[11px] tracking-[0.14em] text-[#555555]">
              {siteConfig.portfolioLabel}
            </p>
          </div>

          <nav
            aria-label="Навигация в подвале"
            className="md:col-span-4 flex flex-col gap-2.5"
          >
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#555555] uppercase mb-1">
              НАВИГАЦИЯ
            </span>
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection(link.href);
                }}
                className="font-mono text-xs tracking-[0.14em] text-[#858585] hover:text-white transition-colors w-fit"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="md:col-span-3 flex flex-col gap-2.5">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#555555] uppercase mb-1">
              КАНАЛЫ СВЯЗИ
            </span>
            {siteConfig.socials.map((soc) => (
              <a
                key={soc.name}
                href={soc.href}
                target={soc.href.startsWith('http') ? '_blank' : undefined}
                rel={
                  soc.href.startsWith('http')
                    ? 'noopener noreferrer'
                    : undefined
                }
                className="font-mono text-xs tracking-[0.14em] text-[#858585] hover:text-[#E44732] transition-colors w-fit"
              >
                {soc.name.toUpperCase()}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-[11px] tracking-[0.14em] text-[#555555]">
            {siteConfig.copyright}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="font-mono text-[11px] tracking-[0.16em] text-[#D5D5D5] hover:text-[#E44732] uppercase inline-flex items-center gap-2 transition-colors cursor-pointer py-1"
          >
            <span>НАВЕРХ</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
