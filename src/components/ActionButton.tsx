import {ChevronRight} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import type {ReactNode} from 'react';

export type ActionVariant = 'primary' | 'whatsapp' | 'location';

interface ActionButtonProps {
  href: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
  variant: ActionVariant;
  index: number;
}

const VARIANT_STYLES: Record<
  ActionVariant,
  {
    wrapper: string;
    overlayGlow: string;
    iconBox: string;
    arrow: string;
    subtitle: string;
  }
> = {
  primary: {
    wrapper:
      'bg-gradient-to-r from-[#D83292] via-[#A9214D] to-[#6E264E] border border-white/30 shadow-[0_14px_34px_-10px_rgba(216,50,146,0.58)] hover:shadow-[0_18px_42px_-10px_rgba(216,50,146,0.75)] hover:border-white/45',
    overlayGlow:
      'bg-[radial-gradient(100%_100%_at_0%_0%,rgba(255,255,255,0.22)_0%,transparent_60%)]',
    iconBox:
      'bg-white/18 border border-white/30 text-white shadow-inner',
    arrow: 'text-white/90 group-hover:text-white',
    subtitle: 'text-white/90',
  },
  whatsapp: {
    wrapper:
      'bg-gradient-to-br from-[#00A878]/26 via-[#006B63]/38 to-[#063834]/55 backdrop-blur-xl border border-[#00A878]/45 shadow-[0_10px_28px_-10px_rgba(0,168,120,0.38)] hover:border-[#00A878]/75 hover:from-[#00A878]/34 hover:via-[#006B63]/46',
    overlayGlow:
      'bg-[radial-gradient(90%_90%_at_10%_10%,rgba(0,168,120,0.24)_0%,transparent_65%)]',
    iconBox:
      'bg-[#00A878]/24 border border-[#00A878]/45 text-[#4CF2BE]',
    arrow: 'text-[#6BF5C8]/80 group-hover:text-[#6BF5C8]',
    subtitle: 'text-white/82',
  },
  location: {
    wrapper:
      'bg-white/[0.075] hover:bg-white/[0.115] backdrop-blur-xl border border-white/16 hover:border-[#D83292]/55 shadow-[0_10px_28px_-12px_rgba(89,53,78,0.5)] hover:shadow-[0_14px_32px_-10px_rgba(216,50,146,0.32)]',
    overlayGlow:
      'bg-[radial-gradient(90%_90%_at_90%_10%,rgba(216,50,146,0.2)_0%,rgba(89,53,78,0.18)_45%,transparent_75%)]',
    iconBox:
      'bg-gradient-to-br from-[#D83292]/28 to-[#59354E]/45 border border-[#D83292]/35 text-white',
    arrow: 'text-white/65 group-hover:text-white',
    subtitle: 'text-white/75',
  },
};

export function ActionButton({
  href,
  title,
  subtitle,
  icon,
  variant,
  index,
}: ActionButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const styles = VARIANT_STYLES[variant];

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={prefersReducedMotion ? false : {opacity: 0, y: 16}}
      animate={{opacity: 1, y: 0}}
      transition={{
        duration: 0.5,
        delay: 0.1 + index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group relative flex min-h-[80px] w-full items-center gap-3.5 overflow-hidden rounded-2xl px-4 py-3.5 transition-all duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.985] focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#120713] focus-visible:outline-none sm:px-[18px] sm:py-4 ${styles.wrapper}`}
    >
      {/* Subtle static surface highlight */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${styles.overlayGlow}`}
      />

      {/* Discreet luminous sheen on primary CTA only */}
      {variant === 'primary' && !prefersReducedMotion && (
        <span
          aria-hidden="true"
          className="animate-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />
      )}

      {/* Icon container */}
      <span
        className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-[1.04] ${styles.iconBox}`}
      >
        {icon}
      </span>

      {/* Label & subtitle */}
      <span className="relative z-10 flex min-w-0 flex-1 flex-col text-left">
        <span className="text-[15.5px] leading-[1.3] font-semibold tracking-[-0.01em] text-white sm:text-[16px]">
          {title}
        </span>
        <span
          className={`mt-0.5 text-[12.5px] leading-[1.4] font-normal sm:text-[13px] ${styles.subtitle}`}
        >
          {subtitle}
        </span>
      </span>

      {/* Discreet redirect arrow */}
      <span
        aria-hidden="true"
        className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 ${styles.arrow}`}
      >
        <ChevronRight className="h-5 w-5" strokeWidth={2.1} />
      </span>
    </motion.a>
  );
}
