// =============================================================================
// Page de vente — Vidéo publicitaire (/video-ia/)
// All copy for the sales page lives here, so it can be edited without touching
// the layout. Texts come from the "Cahier des modifications — Page Vidéo Pro IA"
// (21/12/2026), validated by CRéiACOM: keep them as they are.
// The FAQ below is also published as FAQPage structured data (vite.config.ts).
// =============================================================================

import { whatsappLink } from '../../shared/contact';
import { cldPoster, cldVideo } from '../../shared/cloudinary';

export { whatsappLink } from '../../shared/contact';

// Rule from CRéiACOM (22/12/2026): do not talk about AI on the site, visitors
// are less interested when they know a video is edited with AI.

/** Figures under the client band (wording of this page in the cahier). */
export const VIDEO_STATS = [
  { value: '6+', label: 'années d’expérience en design' },
  { value: '48 h', label: 'livraison la plus rapide' },
  { value: '100 %', label: 'des scripts validés par le client avant la création' },
];

// --- Contact -----------------------------------------------------------------

export const DEFAULT_MESSAGE = 'Bonjour CRéiACOM, je souhaite une vidéo de présentation pour mon business.';
export const IDEA_MESSAGE = 'Bonjour CRéiACOM, je voudrais une idée de vidéo gratuite pour mon activité : ';

// Delivery times, from the client's offer sheet.
export const DELIVERY_FASTEST = '48 h';
export const DELIVERY_RANGE = '48 h à 5 jours';

// Lowest price, shown as a price anchor.
export const STARTING_PRICE = '20 000 F';

/** The three markers repeated under the hero and the final call to action. */
export const MARKERS = [`Dès ${STARTING_PRICE}`, `Prête dès ${DELIVERY_FASTEST}`, 'Script validé par vous'];

// --- Media -------------------------------------------------------------------
// A demo card is only shown when it has a real `video` (.mp4). The examples
// section and its sector filters hide themselves when nothing is left.

export interface VideoItem {
  title: string;
  /** Sector, shown on the card and used for the filters. */
  sector: string;
  client: string;
  poster: string;
  video?: string;
}

const V = 'https://res.cloudinary.com/dh9lweo5j/video/upload';

/** One demo video: the source file, and the second its poster image is taken at. */
const video = (title: string, sector: string, client: string, file: string, posterSecond = 2): VideoItem => ({
  title,
  sector,
  client,
  poster: cldPoster(`${V}/${file}`, posterSecond),
  video: cldVideo(`${V}/${file}`),
});

const CREIACOM_WEB = video(
  'Spot CRéiACOM : sites web et applications',
  'Sites web',
  'CRéiACOM',
  'v1797974151/CReiACOM_GoogleAds_Video3_16x9_v2_Plus229_ffh1p5.mp4',
);

/** Video of the hero (also used on the homepage, « Notre offre phare »). */
export const SHOWREEL: VideoItem = CREIACOM_WEB;

// Examples section, in the order given by CRéiACOM (22/12/2026).
// Add the next videos here; the sector filters follow automatically.
export const DEMOS: VideoItem[] = [
  video('Spot publicitaire Cédimex', 'Imprimerie', 'Cédimex', 'v1797851283/Cedimex_spot_16x9_v5_ldow5k.mp4'),
  CREIACOM_WEB,
  video('Spot BecomePro (Content Banger Machine)', 'Application SaaS', 'BecomePro', 'v1797974368/ContentBangerMachine_spot1_16x9_web_khdiwv.mp4'),
  video('Spot Resto Bar Chez Grand P', 'Restaurant', 'Resto Bar Chez Grand P', 'v1797974368/ChezGrandP_spot_16x9_web_jewywm.mp4'),
  video('Spot Imprimerie 3D : « On efface tout »', 'Imprimerie', 'Imprimerie 3D', 'v1797974410/Imprimerie_3D_-_Spot_1_On_efface_tout_-_16x9_fslmxm.mp4', 6),
  video('Spot CRéiACOM : vendeuse de pagnes', 'Boutique', 'CRéiACOM', 'v1797974423/CReiACOM_GoogleAds_Video2_16x9_v14_Plus229_kkh9ip.mp4'),
  video('Spot Divine Press', 'Imprimerie', 'Divine Press', 'v1797974448/DivinePress_spot_16x9_v7_web_mcmkje.mp4'),
].filter((d) => !!d.video);

/** Alt text required by the cahier: « Vidéo publicitaire pour [secteur] — [client] ». */
export const demoAlt = (d: VideoItem) => `Vidéo publicitaire pour ${d.sector.toLowerCase()} — ${d.client}`;

// --- 1. Hero -----------------------------------------------------------------

export const HERO = {
  label: 'Vidéo publicitaire · Abomey-Calavi, Bénin',
  title: 'Votre vidéo publicitaire prête en 48 h. Sans tournage.',
  subtitle:
    'Restaurants, boutiques, écoles, services : envoyez vos photos et votre logo sur WhatsApp. Un designer écrit le script et crée une vidéo qui donne envie de venir chez vous.',
  cta: 'Commander ma vidéo',
  secondaryCta: 'Recevoir une idée de vidéo gratuite',
  note: 'Réponse sur WhatsApp, sans engagement.',
};

// --- 3. Testimonials ---------------------------------------------------------
// Hidden while empty. Add the texts validated by each client:
// { text: '…', company: 'Nom de l’entreprise', activity: 'imprimerie' }

export interface Testimonial {
  text: string;
  /** Company name: cards show it instead of a first name (decision of CRéiACOM). */
  company: string;
  /** Activity shown under the company name. */
  activity: string;
}

// Texts supplied by CRéiACOM on 23/12/2026, in this order.
export const TESTIMONIALS = {
  title: 'Ils ont choisi la vidéo publicitaire CRéiACOM',
  items: [
    {
      company: "Divine Press",
      activity: "imprimerie",
      text: "Notre vidéo présente nos services de façon claire et moderne. Nous la partageons sur nos statuts WhatsApp et elle nous amène de nouvelles demandes.",
    },
    {
      company: "Imprimerie 3D",
      activity: "imprimerie",
      text: "Nous avons simplement envoyé nos photos et notre logo. En moins de 48 h, nous avions une vidéo professionnelle, sans aucun tournage.",
    },
    {
      company: "BecomePro",
      activity: "application SaaS",
      text: "Le script était bien pensé et la vidéo retient l’attention dès les premières secondes. Exactement ce qu’il nous fallait pour nos réseaux sociaux.",
    },
    {
      company: "Cédimex",
      activity: "imprimerie",
      text: "Spot livré rapidement, avec un rendu professionnel. Le script nous a été soumis avant la création, ce qui nous a rassurés.",
    },
    {
      company: "Chez Grand P",
      activity: "resto-bar",
      text: "Notre nouveau logo et nos tenues ont donné une vraie identité au bar. Nos clients nous reconnaissent tout de suite, même de loin.",
    },
  ] as Testimonial[],
};

// --- 4. Examples -------------------------------------------------------------

export const DEMO_SECTION = {
  label: 'Exemples',
  title: 'Exemples de vidéos publicitaires pour restaurants, boutiques et écoles',
  intro: 'Choisissez votre secteur et regardez des vidéos que nous avons réalisées.',
  allLabel: 'Tous',
};

// --- 5. Problem --------------------------------------------------------------

export const PROBLEM = {
  title: 'Vous publiez, mais personne ne s’arrête ?',
  intro:
    'Sur WhatsApp et Facebook, vos clients font défiler leur écran en quelques secondes. Une photo fixe passe inaperçue. Une vidéo bien rythmée les arrête, et leur donne envie de vous écrire.',
  items: [
    {
      title: 'Vos publications passent inaperçues.',
      text: 'Les réseaux sociaux mettent la vidéo en avant. Une simple photo se perd dans le fil d’actualité.',
    },
    {
      title: 'Un tournage coûte cher.',
      text: 'Équipe, matériel, lieu, montage : il faut un gros budget et des semaines d’organisation.',
    },
    {
      title: 'La vidéo au téléphone fait amateur.',
      text: 'Une image mal cadrée ou un son approximatif donne une image peu sérieuse de votre entreprise.',
    },
  ],
};

// --- 6. Solution -------------------------------------------------------------

export const SOLUTION = {
  label: 'La solution',
  title: 'Une vidéo publicitaire créée par un designer',
  text:
    'Nous partons de ce que vous avez déjà, vos photos, votre logo et votre message, pour créer une vidéo claire, moderne et professionnelle, à votre image.',
  deliverables: [
    'Un script écrit pour vous, que vous validez avant la création',
    'Une voix professionnelle en français ou en anglais',
    'Une musique et un montage qui retiennent l’attention',
    'Prête pour vos statuts WhatsApp, TikTok, Facebook et votre site',
    'Une retouche offerte après la livraison',
  ],
  aiTitle: '« Ça ne va pas faire artificiel ? »',
  aiText:
    'C’est la question qu’on nous pose le plus. Chaque vidéo est écrite, rythmée et vérifiée par un designer. Et vous validez le script avant que nous commencions. Le résultat ressemble à votre marque, pas à un robot.',
};

// --- 7. Process --------------------------------------------------------------

export const STEPS = {
  label: 'Processus',
  title: 'Comment se passe la création de votre vidéo ?',
  intro: 'Vous n’avez rien à filmer. Vous nous envoyez ce que vous avez déjà, nous nous occupons du reste.',
  cta: 'Démarrer maintenant',
  items: [
    {
      title: 'Écrivez-nous sur WhatsApp.',
      text: 'Parlez-nous de votre activité, de votre objectif et de vos clients.',
    },
    {
      title: 'Envoyez vos éléments et l’acompte.',
      text: 'Logo, photos, textes : envoyez ce que vous avez, nous vous guidons pour le reste. Vous réglez 50 % pour lancer le travail.',
    },
    {
      title: 'Vous validez le script.',
      text: 'Nous écrivons le script de votre vidéo. Nous ne commençons la création qu’après votre accord.',
    },
    {
      title: 'Nous créons votre vidéo.',
      text: 'Montage, musique, et voix off selon l’offre choisie.',
    },
    {
      title: 'Vous recevez votre vidéo.',
      text: 'Vous réglez le solde à la livraison. Un détail à ajuster ? La première retouche est offerte.',
    },
  ],
};

// --- 8. Pricing --------------------------------------------------------------
// "Grille tarifaire – Vidéos" supplied by CRéiACOM (22/12/2026): three offers
// in one grid. The deposit (50 %) and the 2nd format (50 % of the offer) are
// calculated on the page from these prices.

export interface OfferVariant {
  duration: string;
  price: number;
}

export interface Offer {
  name: string;
  description: string;
  badge?: string;
  highlight?: boolean;
  variants: OfferVariant[];
}

/** Pre-filled message of every order button. */
export const orderMessage = (offer: Offer, variant: OfferVariant, price: string) =>
  `Bonjour CRéiACOM, je souhaite commander : ${offer.name}, vidéo de ${variant.duration} à ${price}.`;

export const PRICING = {
  label: 'Prix',
  title: 'Combien coûte une vidéo publicitaire ?',
  intro: 'Des prix clairs, sans surprise. Vous payez 50 % pour démarrer, et le solde à la livraison.',
  offers: [
    {
      name: 'Offre découverte',
      description: 'Animation sans voix off.',
      variants: [{ duration: '20 secondes', price: 20000 }],
    },
    {
      name: 'Offre spot publicitaire',
      description: 'Motion design, script et voix off inclus.',
      badge: 'Recommandé',
      highlight: true,
      variants: [
        { duration: '30 secondes', price: 35000 },
        { duration: '45 secondes', price: 45000 },
        { duration: '1 minute', price: 60000 },
        { duration: '90 secondes', price: 75000 },
      ],
    },
    {
      name: 'Offre vidéo UGC',
      description: 'Script inclus. Un avatar présente votre produit face caméra, avec sa voix.',
      variants: [
        { duration: '30 secondes', price: 60000 },
        { duration: '45 secondes', price: 75000 },
        { duration: '1 minute', price: 90000 },
      ],
    },
  ] as Offer[],
  conditions: {
    title: 'Conditions pour toutes les offres',
    items: [
      'Le script doit être validé par le client avant le début de la production.',
      'Une retouche est offerte. Chaque retouche supplémentaire coûte 10 000 F.',
      'Un format est inclus au choix : vertical (9:16) pour TikTok, les Reels et les statuts WhatsApp, ou horizontal (16:9) pour YouTube et Facebook.',
      'Le 2e format coûte 50 % du prix de l’offre.',
      'Un acompte de 50 % est payé à la commande. La production commence seulement après ce paiement.',
      'Un aperçu avec filigrane est envoyé au client pour validation et retouches.',
      'La vidéo finale, sans filigrane et en haute qualité, est envoyée après le paiement des 50 % restants.',
    ],
  },
  secondFormatLabel: '2e format',
  depositLabel: 'Démarrer avec',
  depositNote: 'puis le solde à la livraison',
  totalLabel: 'Prix total',
};

// --- 9. Guarantees -----------------------------------------------------------

export const GUARANTEES = {
  title: 'Vous avancez en toute confiance',
  items: [
    { icon: 'script', title: 'Vous validez le script d’abord.', text: 'Nous ne créons rien tant que le script ne vous convient pas.' },
    { icon: 'payment', title: '50 % pour démarrer.', text: 'Vous payez la moitié à la commande, le solde seulement à la livraison.' },
    {
      icon: 'revisions',
      title: '1 retouche offerte.',
      text: 'Un détail à ajuster après la livraison ? La première retouche est incluse : texte à l’écran, musique, couleurs ou rythme.',
    },
  ] as const,
};

// --- 10. Comparison ----------------------------------------------------------
// The CRéiACOM column comes first and is highlighted.

export const COMPARISON = {
  label: 'Comparatif',
  title: 'Vidéo publicitaire : tournage classique ou création par un designer ?',
  columns: ['CRéiACOM', 'Tournage classique', 'Vidéo au téléphone'],
  rows: [
    { criterion: 'Coût', values: [`Dès ${STARTING_PRICE}`, 'Élevé', 'Faible'] },
    { criterion: 'Délai', values: [DELIVERY_RANGE, 'Plusieurs semaines', 'Rapide'] },
    { criterion: 'Rendu', values: ['Professionnel', 'Professionnel', 'Amateur'] },
    { criterion: 'Votre effort', values: ['Envoyer vos photos', 'Organisation complète', 'Filmer et monter vous-même'] },
    { criterion: 'Script', values: ['Offert, validé par vous', 'À écrire ou à payer', 'À écrire vous-même'] },
  ],
  // true = good, false = bad, null = neutral; one value per column, per row.
  scores: [
    [true, false, true],
    [true, false, true],
    [true, true, false],
    [true, false, false],
    [true, false, false],
  ] as (boolean | null)[][],
};

// --- 11. Where to use it -----------------------------------------------------

export const USAGE = {
  label: 'Utilisations',
  title: 'Une pub vidéo pour WhatsApp, Facebook, TikTok et vos écrans',
  intro:
    'Choisissez le format vertical pour WhatsApp, TikTok et Reels, ou horizontal pour votre site, YouTube et vos écrans en boutique.',
  items: [
    { icon: 'facebook', title: 'Publicités Facebook et Instagram', text: 'Des annonces qui arrêtent le défilement.' },
    { icon: 'whatsapp', title: 'Statuts WhatsApp', text: 'Touchez directement vos contacts.' },
    { icon: 'tiktok', title: 'TikTok et Reels', text: 'Le format vertical qui génère de la portée.' },
    { icon: 'web', title: 'Votre site web', text: 'Présentez votre activité dès la page d’accueil.' },
    { icon: 'screen', title: 'Écrans en boutique', text: 'Captez l’attention sur place.' },
    { icon: 'presentation', title: 'Salons et rendez-vous', text: 'Présentez-vous en 60 secondes chrono.' },
  ] as const,
};

// --- 12. About ---------------------------------------------------------------

export const ABOUT = {
  label: 'Qui est derrière CRéiACOM',
  title: 'Un studio de design à Abomey-Calavi',
  text:
    'CRéiACOM est un studio de design basé à Abomey-Calavi. Depuis plus de 6 ans, nous créons l’identité visuelle et les vidéos de commerces, d’écoles et d’entreprises au Bénin. Tout se passe sur WhatsApp : où que vous soyez dans le pays, nous travaillons avec vous à distance.',
};

// --- 13. FAQ -----------------------------------------------------------------
// The five new questions come first, then the existing ones.

export const FAQ = {
  label: 'FAQ',
  title: 'Vos questions, nos réponses',
  intro: 'Tout ce que vous devez savoir avant de commander votre vidéo.',
  cta: 'Poser une question',
  ctaMessage: 'Bonjour CRéiACOM, j’ai une question sur la vidéo publicitaire.',
  items: [
    {
      question: 'Combien coûte une vidéo publicitaire au Bénin ?',
      answer:
        'Chez CRéiACOM, une vidéo publicitaire coûte de 20 000 F (20 secondes, animation sans voix off) à 75 000 F (90 secondes avec voix off). Une vidéo UGC coûte de 60 000 F à 90 000 F. Le script est toujours inclus.',
    },
    {
      question: 'Quelle durée choisir pour une pub sur Facebook ou WhatsApp ?',
      answer:
        'Pour un statut WhatsApp ou une Story, choisissez 20 à 30 secondes. Pour présenter votre activité sur Facebook ou sur votre site, choisissez 45 secondes à 1 minute.',
    },
    {
      question: 'Peut-on faire une vidéo publicitaire sans tournage ?',
      answer:
        'Oui. Nous partons de vos photos, de votre logo et de vos textes, et nous y ajoutons des animations, de la musique et une voix off.',
    },
    {
      question: 'Comment faire une vidéo publicitaire pour mon restaurant ?',
      answer:
        'Envoyez-nous des photos de vos plats, de votre salle et votre menu. Nous écrivons un script qui met en avant votre spécialité et votre ambiance, et vous le validez avant la création.',
    },
    {
      question: 'Et si le résultat ne me plaît pas ?',
      answer:
        'Vous validez le script avant que nous commencions la vidéo. Vous recevez ensuite un aperçu avec filigrane, et une retouche est offerte pour ajuster un détail.',
    },
    {
      question: 'La vidéo va-t-elle avoir l’air artificielle ?',
      answer:
        'Non. Chaque vidéo est dirigée par un designer : script, rythme, couleurs et montage sont pensés pour votre marque.',
    },
    {
      question: 'Je n’ai pas de bonnes photos, est-ce un problème ?',
      answer:
        'Pas du tout. Envoyez ce que vous avez, même prises au téléphone. Nous vous conseillons sur les éléments à fournir et nous complétons avec des visuels adaptés.',
    },
    {
      question: 'Quelle différence entre un spot et une vidéo UGC ?',
      answer:
        'Le spot est une publicité en motion design, avec un script et une voix off, idéale pour présenter votre activité ou une offre. Dans la vidéo UGC, un avatar présente votre produit face caméra, avec sa voix ; le script est inclus.',
    },
    {
      question: 'Quels sont les délais de livraison ?',
      answer: 'Sous 48 à 72 h pour un spot publicitaire, et sous 72 h à 5 jours pour une vidéo UGC.',
    },
    {
      question: 'Combien de retouches sont incluses ?',
      answer:
        'Une retouche est offerte sur chaque vidéo. Elle couvre les ajustements de texte, de musique, de couleurs ou de rythme. Chaque retouche supplémentaire coûte 10 000 F. Un nouveau script ou un changement complet de concept fait l’objet d’un nouveau prix, annoncé avant de commencer.',
    },
    {
      question: 'Quel format vais-je recevoir ?',
      answer:
        'Un format est inclus, au choix : vertical (9:16) pour TikTok, les Reels et les statuts WhatsApp, ou horizontal (16:9) pour YouTube et Facebook. Le 2e format coûte 50 % du prix de l’offre.',
    },
    {
      question: 'Dans quelles langues peut être la voix off ?',
      answer: 'En français ou en anglais, au choix. La vidéo de 20 secondes est sans voix off : texte animé et musique.',
    },
    {
      question: 'La vidéo m’appartient-elle ?',
      answer: 'Oui. Une fois livrée, vous pouvez utiliser votre vidéo librement sur tous vos supports.',
    },
    {
      question: 'Comment se passe le paiement ?',
      answer: 'En deux étapes : un acompte de 50 % à la commande, qui lance la production, puis les 50 % restants. Vous recevez la vidéo finale, sans filigrane et en haute qualité, après ce second paiement.',
    },
  ],
};

// --- 14. Final CTA -----------------------------------------------------------

export const FINAL_CTA = {
  label: 'Prêt ?',
  title: 'Votre prochaine publicité commence par un message',
  text: 'Dites-nous ce que vous vendez. Nous vous conseillons la bonne durée et nous écrivons le script.',
  cta: 'Commander ma vidéo',
};
