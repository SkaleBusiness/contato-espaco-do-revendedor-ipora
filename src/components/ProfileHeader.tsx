import {motion, useReducedMotion} from 'motion/react';
import {useState} from 'react';
import type {EspacoUnitConfig} from '../config/espacoConfig';

interface ProfileHeaderProps {
  unit: EspacoUnitConfig;
}

export function ProfileHeader({unit}: ProfileHeaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  return (
    <motion.header
      initial={prefersReducedMotion ? false : {opacity: 0, y: 14}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
      className="flex flex-col items-center text-center"
    >
      {/* Circular Avatar (~120px) with luminous brand contour */}
      <div className="relative mb-5 flex items-center justify-center">
        {/* Soft outer ambient halo */}
        <div
          aria-hidden="true"
          className="animate-ring-halo absolute -inset-2.5 rounded-full opacity-75 blur-md"
          style={{
            background:
              'conic-gradient(from 135deg, #D83292, #981B32, #59354E, #006B63, #00A878, #D83292)',
          }}
        />

        {/* Crisp gradient contour ring */}
        <div
          className="relative h-[124px] w-[124px] rounded-full p-[2.5px] shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
          style={{
            background:
              'linear-gradient(135deg, #D83292 0%, #981B32 38%, #59354E 65%, #00A878 100%)',
          }}
        >
          <div className="h-full w-full overflow-hidden rounded-full bg-[#1a0b1c] ring-1 ring-white/20">
            {!imgError ? (
              <img
                src={unit.profileImage}
                alt={unit.profileImageAlt}
                width={120}
                height={120}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div
                className="flex h-full w-full items-center justify-center px-3 text-center text-xs font-semibold text-white"
                style={{
                  background:
                    'linear-gradient(135deg, #D83292 0%, #59354E 50%, #00A878 100%)',
                }}
              >
                Grupo Boticário
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Identity Hierarchy */}
      <p className="text-[12.5px] font-medium tracking-[0.22em] text-white/80 uppercase">
        {unit.brandLabel}
      </p>

      {/* City & State Lockup with refined hairline framing */}
      <div className="mt-1.5 flex items-center justify-center gap-3">
        <span
          aria-hidden="true"
          className="h-px w-6 bg-gradient-to-r from-transparent to-[#D83292]/80"
        />
        <span className="text-[24px] font-bold tracking-[0.14em] text-white uppercase sm:text-[26px]">
          {unit.city} – {unit.state}
        </span>
        <span
          aria-hidden="true"
          className="h-px w-6 bg-gradient-to-l from-transparent to-[#00A878]/80"
        />
      </div>

      {/* Main Headline */}
      <h1 className="mt-4 max-w-[340px] text-[19px] leading-[1.35] font-semibold tracking-[-0.01em] text-balance text-white sm:max-w-[380px] sm:text-[21px]">
        {unit.headline}
      </h1>

      {/* Complementary Copy */}
      <p className="mt-2.5 max-w-[360px] text-[13.5px] leading-[1.6] font-normal text-white/78 sm:text-[14px]">
        {unit.subheadline}
      </p>
    </motion.header>
  );
}
