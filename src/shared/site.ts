// =============================================================================
// Shared site data: contact details, client names and figures used on both
// the homepage and the Vidéo Pro IA page. Texts come from the two
// "Cahier des modifications" (21/12/2026) and are validated by CRéiACOM.
// =============================================================================

// WhatsApp number, international format, digits only (no +, no spaces).
export const WHATSAPP_NUMBER = '2290166409720';
export const PHONE_DISPLAY = '+229 01 66 40 97 20';
export const PHONE_LINK = 'tel:+2290166409720';

export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

/** Default message for every "talk about a project" button of the homepage. */
export const PROJECT_MESSAGE = 'Bonjour CRéiACOM, j’aimerais discuter d’un projet pour ma marque.';
export const PROJECT_LINK = whatsappLink(PROJECT_MESSAGE);

export const quoteLink = (service: string) =>
  whatsappLink(`Bonjour CRéiACOM, je souhaite un devis pour : ${service}.`);

export const VIDEO_PAGE = '/video-ia/';

/** Clients shown in the scrolling band. Always "Resto Bar Chez Grand P" in full. */
export const CLIENTS = [
  'Cédimex',
  'Resto Bar Chez Grand P',
  'BecomePro (Content Banger Machine)',
  'Complexe Scolaire Samuel et Timothée',
  'Resto Bar Poponon',
  'Bar Sodok Resto',
  'Klean Max',
  'Tokannu',
  'la Gab',
  'OMOA',
];

export interface Stat {
  value: string;
  label: string;
}

export const HOME_STATS: Stat[] = [
  { value: '6+', label: 'années d’expérience en design' },
  { value: '48 h', label: 'pour une vidéo publicitaire' },
  { value: '100 %', label: 'des scripts vidéo validés par le client avant la création' },
];

export const VIDEO_STATS: Stat[] = [
  { value: '6+', label: 'années d’expérience en design' },
  { value: '48 h', label: 'livraison la plus rapide' },
  { value: '100 %', label: 'des scripts validés par le client avant la création' },
];

// Cédimex ad spot (16:9), the first real demo video. The poster is a frame
// taken from the video by Cloudinary (so_2 = image at 2 seconds).
export const CEDIMEX_VIDEO =
  'https://res.cloudinary.com/dh9lweo5j/video/upload/v1797851283/Cedimex_spot_16x9_v5_ldow5k.mp4';
export const CEDIMEX_POSTER =
  'https://res.cloudinary.com/dh9lweo5j/video/upload/so_2/v1797851283/Cedimex_spot_16x9_v5_ldow5k.jpg';
