import { motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import { approachPrinciples } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 py-20 sm:py-28 lg:py-32 border-b border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <SectionHeader
          eyebrow="01 / ОБО МНЕ И ПОДХОД"
          line1="НЕ ПРОСТО ИДЕИ."
          line2="РЕАЛЬНАЯ РЕАЛИЗАЦИЯ."
          description="Меня интересует не только создание идей, но и возможность превращать их в реальные продукты, системы и решения."
        />

        {/* Portrait + Biography & Focus Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-20 sm:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 group"
          >
            <div className="border border-white/[0.1] bg-[#0A0A0A] p-3">
              <EditorialImage
                src={siteConfig.portraitImage}
                alt="SHAKAR — Цифровой билдер"
                aspectClass="aspect-[3/4]"
                fallbackLabel="SHAKAR — ПОРТРЕТ"
              />
              <div className="pt-3 px-1 flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-[#858585]">
                <span>SHAKAR / УЗБЕКИСТАН</span>
                <span>ПОРТФОЛИО БИЛДЕРА</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col gap-10"
          >
            <div>
              <h3 className="font-mono text-xs tracking-[0.2em] text-[#E44732] uppercase mb-3">
                БИОГРАФИЯ
              </h3>
              <p className="text-[#D5D5D5] text-base sm:text-lg leading-relaxed">
                Независимый цифровой билдер на стыке продукта, бизнес-процессов
                и технологий. Работаю с полным циклом осмысления задачи: от
                поиска корневой проблемы в клиентском сервисе или операциях до
                проектирования архитектуры, UX-логики и создания рабочих
                прототипов с использованием современных веб-технологий и AI.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-white/[0.08]">
              <div>
                <h3 className="font-mono text-xs tracking-[0.2em] text-white uppercase mb-3">
                  ПРОФЕССИОНАЛЬНЫЕ ИНТЕРЕСЫ
                </h3>
                <ul className="space-y-2.5 text-sm sm:text-base text-[#D5D5D5]">
                  <li>Продуктовый и проектный менеджмент</li>
                  <li>Оптимизация бизнес-процессов и CRM</li>
                  <li>Системная и информационная архитектура</li>
                  <li>Прикладная AI-автоматизация</li>
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-xs tracking-[0.2em] text-white uppercase mb-3">
                  ПРИНЦИПЫ РАБОТЫ
                </h3>
                <ul className="space-y-2.5 text-sm sm:text-base text-[#D5D5D5]">
                  <li>Честность в статусах: концепт не выдаётся за релиз</li>
                  <li>Приоритет структуры над декором</li>
                  <li>Измеримая польза для пользователя</li>
                  <li>Прозрачная логика решений</li>
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-white/[0.08]">
              <h3 className="font-mono text-xs tracking-[0.2em] text-white uppercase mb-3">
                ВЕКТОР РАЗВИТИЯ
              </h3>
              <p className="text-[#858585] text-sm sm:text-base leading-relaxed">
                Углубляюсь в управление цифровыми продуктами и проектами:
                связываю бизнес-аналитику, UX-проектирование, клиентский опыт и
                быструю инженерную валидацию гипотез в единую систему создания
                ценности.
              </p>
            </div>
          </motion.div>
        </div>

        {/* MY APPROACH Block */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/[0.12]">
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#858585] uppercase mb-2">
                ОПЕРАЦИОННЫЕ ПРИНЦИПЫ
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl text-white uppercase tracking-tight">
                МОЙ ПОДХОД
              </h3>
            </div>
            <span className="font-mono text-xs tracking-[0.16em] text-[#555555] tabular-nums">
              05 КЛЮЧЕВЫХ ПРИНЦИПОВ
            </span>
          </div>

          <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
            {approachPrinciples.map((item) => (
              <div
                key={item.number}
                className="group py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline hover:bg-white/[0.025] transition-colors duration-200 px-3 -mx-3"
              >
                <div className="md:col-span-5 flex items-baseline gap-4 sm:gap-6">
                  <span className="font-mono text-xs tracking-[0.18em] text-[#E44732] tabular-nums shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
                    {item.number}
                  </span>
                  <span className="font-mono text-sm sm:text-base tracking-[0.1em] text-white font-medium">
                    — {item.title}
                  </span>
                </div>
                <p className="md:col-span-7 text-sm sm:text-base text-[#858585] group-hover:text-[#D5D5D5] transition-colors duration-200 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
