import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface HeroSectionProps {
  onNavigate: (href: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative z-10 min-h-[calc(100vh-4rem)] pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20 flex flex-col justify-between border-b border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-14 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left Editorial Typographic Composition */}
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-[10px] sm:text-xs tracking-[0.2em] text-[#858585] uppercase mb-5 sm:mb-7"
            >
              МЕЖДИСЦИПЛИНАРНЫЙ БИЛДЕР / ИЗБРАННЫЕ РАБОТЫ / 2026
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif font-normal text-white uppercase tracking-[-0.025em] leading-[0.94] text-[clamp(2.35rem,6.1vw,5.75rem)] text-balance"
            >
              ПРЕВРАЩАЮ{' '}
              <br />
              ИДЕИ В РЕАЛЬНЫЕ{' '}
              <br />
              ПРОДУКТЫ.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 sm:mt-9 max-w-2xl text-[#D5D5D5] text-sm sm:text-lg leading-relaxed font-normal"
            >
              Я изучаю технологии, создаю цифровые продукты, совершенствую
              бизнес-процессы и превращаю идеи в работающие решения.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 sm:mt-11 flex flex-wrap items-center gap-3.5 sm:gap-4"
            >
              <button
                type="button"
                onClick={() => onNavigate('#projects')}
                className="px-6 sm:px-7 py-3.5 min-h-[46px] bg-white text-[#050505] hover:bg-[#E44732] hover:text-white font-mono text-xs font-medium tracking-[0.16em] uppercase inline-flex items-center gap-2.5 transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>СМОТРЕТЬ ПРОЕКТЫ</span>
                <ArrowUpRight size={15} />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('#contact')}
                className="px-6 sm:px-7 py-3.5 min-h-[46px] bg-transparent border border-white/35 text-white hover:border-white hover:bg-white/[0.06] font-mono text-xs font-medium tracking-[0.16em] uppercase transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                СВЯЗАТЬСЯ
              </button>
            </motion.div>
          </div>

          {/* Right Builder Profile Card */}
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Профиль билдера"
            className="lg:col-span-4 w-full bg-[#0A0A0A]/90 border border-white/[0.14] p-5 sm:p-7"
          >
            <div className="pb-3.5 border-b border-white/[0.1] flex items-center justify-between">
              <span className="font-mono text-xs tracking-[0.16em] text-white">
                [ ПРОФИЛЬ БИЛДЕРА ]
              </span>
              <span className="font-mono text-[10px] tracking-[0.16em] text-[#E44732] tabular-nums">
                2026
              </span>
            </div>

            <dl className="divide-y divide-white/[0.08]">
              {siteConfig.builderProfile.map((row) => (
                <div
                  key={row.key}
                  className="py-3 sm:py-3.5 flex items-center justify-between gap-4 font-mono text-[11px] sm:text-xs tracking-[0.1em]"
                >
                  <dt className="text-[#858585] shrink-0">{row.key}</dt>
                  <dd className="text-white text-right font-medium inline-flex items-center gap-2">
                    {row.key === 'СТАТУС' && (
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 bg-[#E44732] inline-block shrink-0"
                      />
                    )}
                    <span>{row.value}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="pt-3.5 border-t border-white/[0.08]">
              <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] text-[#858585] leading-relaxed">
                {siteConfig.builderProfileFooter}
              </p>
            </div>
          </motion.aside>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-14 mt-10 lg:mt-14">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('#about');
          }}
          className="inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-[#858585] hover:text-white transition-colors group py-1"
        >
          <span className="w-8 h-[1px] bg-white/25 group-hover:w-12 group-hover:bg-[#E44732] transition-all duration-200" />
          <span>ЛИСТАЙТЕ ВНИЗ</span>
          <ArrowDown size={13} className="text-[#E44732]" />
        </a>
      </div>
    </section>
  );
}
