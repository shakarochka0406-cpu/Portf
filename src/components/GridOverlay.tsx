export function GridOverlay() {
  return (
    <>
      {/* Persistent low-contrast editorial grid across all sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 editorial-grid-bg"
      />

      {/* Edge vertical technical labels on large screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-4 top-1/2 -translate-y-1/2 z-10 hidden xl:flex items-center"
      >
        <span
          className="font-mono text-[10px] tracking-[0.26em] text-[#555555] uppercase select-none"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          ПЕРСОНАЛЬНОЕ ПОРТФОЛИО
        </span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-4 top-1/2 -translate-y-1/2 z-10 hidden xl:flex items-center"
      >
        <span
          className="font-mono text-[10px] tracking-[0.26em] text-[#555555] uppercase select-none"
          style={{ writingMode: 'vertical-rl' }}
        >
          ИЗБРАННЫЕ РАБОТЫ / 2026
        </span>
      </div>
    </>
  );
}
