import { motion } from 'motion/react';

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="relative z-10 py-24 sm:py-32 lg:py-40 bg-[#0A0A0A]/80 border-b border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#E44732] uppercase mb-6">
            05 / ЛИЧНАЯ ФИЛОСОФИЯ
          </p>

          <h2 className="font-serif font-normal text-white uppercase tracking-[-0.025em] leading-[0.94] text-[clamp(2.5rem,6.4vw,5.75rem)] text-balance">
            ПОЗНАЙ САМОГО СЕБЯ.
          </h2>
          <p className="mt-4 font-serif italic text-xl sm:text-2xl text-[#858585]">
            Nosce te ipsum.
          </p>

          <blockquote className="mt-12 sm:mt-16 pt-10 border-t border-white/[0.1] max-w-4xl">
            <p className="font-serif text-2xl sm:text-4xl lg:text-[2.75rem] text-white leading-[1.22] tracking-[-0.01em]">
              «Развитие начинается с понимания себя. Ошибки — часть процесса.
              Ответственность за результат — основа роста».
            </p>
          </blockquote>

          <div className="mt-14 pt-10 border-t border-white/[0.08] grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div>
              <span className="block font-mono text-[11px] tracking-[0.16em] text-[#858585] uppercase mb-2.5">
                I / ЯСНОСТЬ ПРЕЖДЕ ВСЕГО
              </span>
              <p className="text-sm sm:text-base text-[#D5D5D5] leading-relaxed">
                Ясность мышления важнее скорости суеты. Прежде чем строить
                систему, важно точно сформулировать, какую проблему она решает.
              </p>
            </div>

            <div>
              <span className="block font-mono text-[11px] tracking-[0.16em] text-[#858585] uppercase mb-2.5">
                II / ИТЕРАЦИЯ ВМЕСТО ИЛЛЮЗИЙ
              </span>
              <p className="text-sm sm:text-base text-[#D5D5D5] leading-relaxed">
                Лучше честный рабочий прототип и реальная проверка гипотезы,
                чем бесконечная полировка концепции в отрыве от практики.
              </p>
            </div>

            <div>
              <span className="block font-mono text-[11px] tracking-[0.16em] text-[#858585] uppercase mb-2.5">
                III / ОТВЕТСТВЕННОСТЬ
              </span>
              <p className="text-sm sm:text-base text-[#D5D5D5] leading-relaxed">
                Качество результата — прямое отражение внимания к деталям,
                дисциплины и готовности отвечать за принятые решения.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
