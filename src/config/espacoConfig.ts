export interface EspacoUnitConfig {
  id: string;
  brandLabel: string;
  city: string;
  state: string;
  profileImage: string;
  profileImageAlt: string;
  headline: string;
  subheadline: string;
  whatsappNumber: string;
  whatsappMessage: string;
  whatsappUrl: string;
  locationUrl: string;
}

export interface GlobalInstitutionalConfig {
  resellerSignupUrl: string;
  skaleLogo: string;
  skaleLogoAlt: string;
  skaleUrl: string;
  skaleLabel: string;
}

/**
 * Configurações globais compartilhadas entre todas as unidades
 * do Espaço do Revendedor Grupo Boticário.
 */
export const GLOBAL_CONFIG: GlobalInstitutionalConfig = {
  resellerSignupUrl: 'https://revenda.boticario.com.br/',
  skaleLogo: '/assets/aistudio/logomarca_skale_ef9afbc7.png',
  skaleLogoAlt: 'Skale Marketing',
  skaleUrl: 'https://www.instagram.com/skale.business/',
  skaleLabel: 'Gestão de Tráfego Pago e Marketing por',
};

/**
 * Helper para gerar links wa.me padronizados ao replicar novas unidades.
 */
export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const sanitized = phoneDigits.replace(/\D/g, '');
  return `https://wa.me/${sanitized}?text=${encodeURIComponent(message)}`;
}

/**
 * Configuração da unidade ativa: Iporá – GO.
 * Para criar páginas de outras cidades, adicione um novo objeto EspacoUnitConfig.
 */
export const IPORA_UNIT_CONFIG: EspacoUnitConfig = {
  id: 'ipora-go',
  brandLabel: 'Espaço do Revendedor',
  city: 'Iporá',
  state: 'GO',
  profileImage: '/assets/aistudio/Marcas_do_Grupo_Botica_rio_b4cd6988.png',
  profileImageAlt: 'Revendedores Grupo Boticário — Marcas oficiais',
  headline: 'Transforme sua paixão por beleza em novas oportunidades.',
  subheadline:
    'Revenda as marcas que os brasileiros amam e construa novas possibilidades para o seu futuro.',
  whatsappNumber: '+55 (64) 99343-6866',
  whatsappMessage:
    'Olá, vim pelo instagram e quero falar no Espaço do Revendedor de Iporá.',
  whatsappUrl:
    'https://wa.me/5564993436866?text=Ol%C3%A1%2C%20vim%20pelo%20instagram%20e%20quero%20falar%20no%20Espa%C3%A7o%20do%20Revendedor%20de%20Ipor%C3%A1.',
  locationUrl: 'https://www.google.com/maps?q=-16.44147,-51.1232159&z=17&hl=pt-BR',
};
