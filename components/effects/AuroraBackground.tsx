"use client";

export function AuroraBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 hero-gradient-bg" />
      <div
        className="aurora-orb absolute -left-1/4 top-0 h-[480px] w-[480px] rounded-full blur-[110px] md:blur-[130px]"
        style={{ background: "var(--orb-gold)" }}
      />
      <div
        className="aurora-orb aurora-orb-blue absolute -right-1/4 top-1/3 h-[380px] w-[380px] rounded-full blur-[90px] md:blur-[110px]"
        style={{ background: "var(--orb-neutral)" }}
      />
    </div>
  );
}
