import {MapPin, UserPlus} from 'lucide-react';
import {ActionButton} from './components/ActionButton';
import {AmbientBackdrop} from './components/AmbientBackdrop';
import {ProfileHeader} from './components/ProfileHeader';
import {SkaleSignature} from './components/SkaleSignature';
import {WhatsAppIcon} from './components/WhatsAppIcon';
import {
  GLOBAL_CONFIG,
  IPORA_UNIT_CONFIG,
  type EspacoUnitConfig,
  type GlobalInstitutionalConfig,
} from './config/espacoConfig';

interface EspacoLinkBioProps {
  unit?: EspacoUnitConfig;
  globalConfig?: GlobalInstitutionalConfig;
}

export function EspacoLinkBio({
  unit = IPORA_UNIT_CONFIG,
  globalConfig = GLOBAL_CONFIG,
}: EspacoLinkBioProps) {
  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden">
      <AmbientBackdrop />

      <main className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-[480px] flex-col justify-between px-4 pt-8 pb-7 sm:px-6 sm:pt-12 sm:pb-10">
        <div className="flex flex-col">
          <ProfileHeader unit={unit} />

          <nav
            aria-label={`Ações principais — ${unit.brandLabel} ${unit.city}`}
            className="mt-8 flex flex-col gap-3.5 sm:mt-9 sm:gap-4"
          >
            <ActionButton
              index={0}
              variant="primary"
              href={globalConfig.resellerSignupUrl}
              title="Seja um revendedor"
              subtitle="Comece sua jornada no universo da beleza."
              icon={<UserPlus className="h-[22px] w-[22px]" strokeWidth={2.1} />}
            />

            <ActionButton
              index={1}
              variant="whatsapp"
              href={unit.whatsappUrl}
              title="Fale com nosso Espaço do Revendedor"
              subtitle="Atendimento pelo WhatsApp."
              icon={<WhatsAppIcon className="h-[23px] w-[23px]" />}
            />

            <ActionButton
              index={2}
              variant="location"
              href={unit.locationUrl}
              title="Conheça nosso Espaço do Revendedor"
              subtitle="Veja nossa localização e trace sua rota."
              icon={<MapPin className="h-[22px] w-[22px]" strokeWidth={2.1} />}
            />
          </nav>
        </div>

        <SkaleSignature config={globalConfig} />
      </main>
    </div>
  );
}

export default function App() {
  return <EspacoLinkBio />;
}
