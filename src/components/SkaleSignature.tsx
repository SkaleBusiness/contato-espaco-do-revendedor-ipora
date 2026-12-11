import {motion, useReducedMotion} from 'motion/react';
import {useState} from 'react';
import type {GlobalInstitutionalConfig} from '../config/espacoConfig';

interface SkaleSignatureProps {
  config: GlobalInstitutionalConfig;
}

export function SkaleSignature({config}: SkaleSignatureProps) {
  const prefersReducedMotion = useReducedMotion();
  const [logoError, setLogoError] = useState(false);

  return (
    <motion.footer
      initial={prefersReducedMotion ? false : {opacity: 0, y: 12}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.5, delay: 0.36, ease: [0.16, 1, 0.3, 1]}}
      className="mt-8 w-full pt-2"
    >
      <a
        href={config.skaleUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${config.skaleLabel} ${config.skaleLogoAlt} — Abrir Instagram`}
        className="group relative flex min-h-[68px] w-full items-center justify-between gap-3.5 overflow-hidden rounded-2xl border border-white/14 bg-black/35 px-4 py-3.5 shadow-[0_10px_28px_-10px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-white/28 hover:bg-black/48 active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#120713] focus-visible:outline-none sm:gap-4 sm:px-5"
      >
        {/* Subtle top rim highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        {/* Left text */}
        <span className="min-w-0 flex-1 text-left text-[11.5px] leading-[1.45] font-normal tracking-[0.01em] text-white/78 transition-colors duration-200 group-hover:text-white/95 sm:text-[12px]">
          {config.skaleLabel}
        </span>

        {/* Thin vertical divider */}
        <span
          aria-hidden="true"
          className="h-9 w-px shrink-0 bg-gradient-to-b from-transparent via-white/30 to-transparent"
        />

        {/* Right official Skale Marketing logo (cropped purely to trim empty transparent margin) */}
        <span className="flex shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-[1.03]">
          {!logoError ? (
            <span className="relative block h-[38px] w-[126px] overflow-hidden sm:h-[42px] sm:w-[139px]">
              <img
                src={config.skaleLogo}
                alt={config.skaleLogoAlt}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="pointer-events-none absolute max-w-none select-none"
                style={{
                  width: '124.35%',
                  height: 'auto',
                  left: '-11.40%',
                  top: '-67.67%',
                }}
              />
            </span>
          ) : (
            <span className="text-sm font-bold tracking-wide text-white">
              {config.skaleLogoAlt}
            </span>
          )}
        </span>
      </a>
    </motion.footer>
  );
}
