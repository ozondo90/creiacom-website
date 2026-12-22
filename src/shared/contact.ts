// CRéiACOM contact details (cahier des modifications, 21/12/2026).
// Used by the homepage and the shared footer.

/** WhatsApp number, international format, digits only (no +, no spaces). */
export const WHATSAPP_NUMBER = '2290166409720';
export const PHONE_DISPLAY = '+229 01 66 40 97 20';
export const PHONE_LINK = 'tel:+2290166409720';

export const EMAIL = 'creia.bj@gmail.com';

export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

/** Message of every "talk about a project" button of the homepage. */
export const PROJECT_LINK = whatsappLink('Bonjour CRéiACOM, j’aimerais discuter d’un projet pour ma marque.');
