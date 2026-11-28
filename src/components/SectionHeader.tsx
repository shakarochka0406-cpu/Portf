import { motion } from 'motion/react';

interface SectionHeaderProps {
  eyebrow: string;
  line1: string;
  line2?: string;
  description?: string;
  rightSlot?: React.ReactNode;
  size?: 'lg' | 'md';
}

export function SectionHeader({
  eyebrow,
  line1,
  line2,
  description,
  rightSlot,
  size = 'lg',
}: SectionHeaderProps) {
  const headingSize =
    size === 'lg'
      ? 'text-[clamp(2.25rem,5vw,4.5rem)]'
      : 'text-[clamp(2.1rem,4.6vw,4.15rem)]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-20"
    >
      <div>
        <p className="font-mono text-[11px] tracking-[0.22em] text-[#858585] uppercase mb-5">
          {eyebrow}
        </p>
        <h2
          className={`font-serif font-normal text-white uppercase tracking-[-0.02em] leading-[0.96] ${headingSize} text-balance`}
        >
          {line1}
          {line2 ? (
            <>
              {' '}
              <br />
              {line2}
            </>
          ) : null}
        </h2>
        {description && !rightSlot ? (
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-[#D5D5D5] leading-relaxed">
            {description}
          </p>
        ) : null}
      </div>

      {rightSlot ? (
        <div className="lg:max-w-md">{rightSlot}</div>
      ) : description && rightSlot ? null : null}
    </motion.div>
  );
}
