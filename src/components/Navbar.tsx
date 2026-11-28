import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface NavbarProps {
  onNavigateSection: (href: string) => void;
  activeProjectSlug: string | null;
  activeSection: string;
}

export function Navbar({
  onNavigateSection,
  activeProjectSlug,
  activeSection,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigateSection(href);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 h-16 bg-[#050505]/92 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-[1440px] mx-auto h-full px-5 sm:px-8 lg:px-14 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="font-serif text-xl sm:text-2xl tracking-[0.06em] text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44732]"
        >
          {siteConfig.brand}
        </a>

        {/* Zone 2: Desktop & Tablet Single-Line Navigation */}
        <nav
          aria-label="Основная навигация"
          className="hidden md:flex items-center gap-4 lg:gap-7"
        >
          {siteConfig.navLinks.map((item) => {
            const sectionId = item.href.replace('#', '');
            const isActive =
              activeProjectSlug !== null
                ? item.href === '#projects'
                : activeSection === sectionId;

            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className={`relative font-mono text-[10px] lg:text-[11px] tracking-[0.14em] lg:tracking-[0.18em] whitespace-nowrap shrink-0 py-1.5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44732] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:bg-[#E44732] after:transition-all after:duration-200 ${
                  isActive
                    ? 'text-white after:w-full'
                    : 'text-[#858585] hover:text-white after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Availability & Primary CTA (Desktop & Tablet) */}
        <div className="hidden md:flex items-center gap-5 shrink-0">
          <div className="hidden xl:flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#858585] whitespace-nowrap shrink-0">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"
            />
            <span>{siteConfig.availability.label}</span>
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('#contact')}
            className="px-4 py-2.5 bg-[#E44732] hover:bg-[#B9372B] text-white font-mono text-[11px] font-medium tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            ОБСУДИТЬ ПРОЕКТ
          </button>
        </div>

        {/* Mobile Actions (<768px) */}
        <div className="flex md:hidden items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('#contact')}
            className="px-3 py-2.5 min-h-[44px] bg-[#E44732] hover:bg-[#B9372B] text-white font-mono text-[10px] tracking-[0.12em] uppercase whitespace-nowrap shrink-0"
          >
            НАПИСАТЬ
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="w-11 h-11 flex items-center justify-center border border-white/[0.14] text-white hover:border-white/40 transition-colors"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 h-[calc(100vh-4rem)] bg-[#050505] border-t border-white/[0.08] z-50 px-6 py-8 flex flex-col justify-between">
          <nav
            aria-label="Мобильная навигация"
            className="flex flex-col divide-y divide-white/[0.08]"
          >
            {siteConfig.navLinks.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="py-4 min-h-[52px] flex items-center justify-between text-white font-serif text-2xl tracking-wide hover:text-[#E44732] transition-colors"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-[#555555]">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="pt-6 border-t border-white/[0.08] flex flex-col gap-4">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.12em] text-[#858585]">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"
              />
              <span>{siteConfig.availability.label}</span>
            </div>
            <button
              type="button"
              onClick={() => handleLinkClick('#contact')}
              className="w-full py-3.5 min-h-[48px] bg-[#E44732] text-white font-mono text-xs tracking-[0.16em] uppercase"
            >
              ОБСУДИТЬ ПРОЕКТ
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
