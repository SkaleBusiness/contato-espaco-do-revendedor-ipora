export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden bg-[#120713]"
    >
      {/* Base multi-tone depth gradient */}
      <div
        className="absolute inset-0 opacity-95"
        style={{
          background:
            'radial-gradient(120% 90% at 15% 10%, rgba(216, 50, 146, 0.34) 0%, rgba(152, 27, 50, 0.22) 32%, rgba(89, 53, 78, 0.28) 58%, rgba(18, 7, 19, 0.96) 100%)',
        }}
      />

      {/* Top-left magenta & wine luminous aura */}
      <div
        className="animate-aurora absolute -top-[18%] -left-[22%] h-[70vmax] w-[70vmax] rounded-full opacity-55 blur-[95px]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(216, 50, 146, 0.55) 0%, rgba(152, 27, 50, 0.35) 42%, transparent 72%)',
        }}
      />

      {/* Center plum atmospheric bridge */}
      <div
        className="animate-aurora-reverse absolute top-[24%] left-[12%] h-[58vmax] w-[58vmax] rounded-full opacity-45 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(89, 53, 78, 0.65) 0%, rgba(152, 27, 50, 0.22) 50%, transparent 75%)',
        }}
      />

      {/* Bottom-right emerald & petrol green aura */}
      <div
        className="animate-aurora absolute -right-[18%] -bottom-[20%] h-[68vmax] w-[68vmax] rounded-full opacity-55 blur-[100px]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(0, 168, 120, 0.45) 0%, rgba(0, 107, 99, 0.38) 44%, transparent 74%)',
        }}
      />

      {/* Subtle architectural fine grid light veil */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage:
            'radial-gradient(ellipse 75% 65% at 50% 42%, black 20%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 65% at 50% 42%, black 20%, transparent 100%)',
        }}
      />

      {/* Edge contrast vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, transparent 35%, rgba(10, 4, 12, 0.58) 100%)',
        }}
      />
    </div>
  );
}
