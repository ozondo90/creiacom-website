// =============================================================================
// Page de vente — Vidéo Pro IA
// All copy for the sales page lives here, so it can be edited without touching
// the layout. Anything marked "À CONFIRMER" is a placeholder that the client
// must validate or replace before the page goes live.
// =============================================================================

// --- Contact -----------------------------------------------------------------

// À CONFIRMER: WhatsApp number, international format, digits only (no +, no spaces).
export const WHATSAPP_NUMBER = '22900000000';

export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const DEFAULT_MESSAGE =
  "Bonjour CRéiACOM, je souhaite une vidéo de présentation pour mon business.";

// Delivery times, from the client's offer sheet.
export const DELIVERY_FASTEST = '48 h';
export const DELIVERY_RANGE = '48 h à 5 jours';

// Lowest price, shown in the hero as a price anchor.
export const STARTING_PRICE = '10 000 F';

// --- Media -------------------------------------------------------------------
// `poster` is the image shown before playing. Add a `video` URL (.mp4) to make
// the card playable; without one the card shows "Démo bientôt disponible".

export interface VideoItem {
  title: string;
  sector: string;
  poster: string;
  video?: string;
}

// Cedimex ad spot (16:9). The poster is a frame taken from the video itself
// by Cloudinary (so_2 = image at 2 seconds), so no separate image is needed.
const CEDIMEX_VIDEO = 'https://res.cloudinary.com/dh9lweo5j/video/upload/v1797851283/Cedimex_spot_16x9_v5_ldow5k.mp4';
const CEDIMEX_POSTER = 'https://res.cloudinary.com/dh9lweo5j/video/upload/so_2/v1797851283/Cedimex_spot_16x9_v5_ldow5k.jpg';

export const SHOWREEL: VideoItem = {
  title: 'Showreel Vidéo Pro IA',
  sector: 'Showreel',
  poster: CEDIMEX_POSTER,
  video: CEDIMEX_VIDEO,
};

// À CONFIRMER: every example currently plays the Cedimex spot. Replace each
// `video` (and `poster`) with a real demo for that sector when available.
export const DEMOS: VideoItem[] = [
  { title: 'Présentation de restaurant', sector: 'Restaurant', poster: CEDIMEX_POSTER, video: CEDIMEX_VIDEO },
  { title: 'Rentrée scolaire', sector: 'École', poster: CEDIMEX_POSTER, video: CEDIMEX_VIDEO },
  { title: 'Services de nettoyage', sector: 'Services', poster: CEDIMEX_POSTER, video: CEDIMEX_VIDEO },
  { title: 'Lancement de collection', sector: 'Boutique', poster: CEDIMEX_POSTER, video: CEDIMEX_VIDEO },
  { title: 'Soirée événementielle', sector: 'Restaurant', poster: CEDIMEX_POSTER, video: CEDIMEX_VIDEO },
  { title: 'Nouveau produit en vitrine', sector: 'Boutique', poster: CEDIMEX_POSTER, video: CEDIMEX_VIDEO },
];

// --- 1. Hero -----------------------------------------------------------------

export const HERO = {
  label: 'Vidéo Pro IA',
  title: 'Une vidéo pro de votre business. Sans tournage',
  subtitle:
    "Envoyez-nous vos photos, votre logo et votre message. Nous en faisons une vidéo de présentation professionnelle, prête à publier sur vos réseaux, votre site et vos statuts WhatsApp.",
  cta: 'Commander ma vidéo',
  secondaryCta: 'Voir des exemples',
  reassurance: [`Dès ${STARTING_PRICE}`, `Livrée dès ${DELIVERY_FASTEST}`, 'Script offert'],
};

// Real figures, already used on the homepage.
export const STATS = [
  { value: '6+', label: "Années d'expérience" },
  { value: '+500', label: 'Clients satisfaits' },
  { value: '+200', label: 'Projets réalisés' },
];

// --- 3. Problem --------------------------------------------------------------

export const PROBLEM = {
  label: 'Le constat',
  title: 'Sans vidéo, votre business reste invisible',
  intro:
    "Aujourd'hui, vos clients découvrent les entreprises en faisant défiler leur téléphone. Ce qui ne bouge pas, ils ne le voient pas.",
  items: [
    {
      title: 'Vos publications passent inaperçues',
      text: "Les réseaux sociaux mettent la vidéo en avant. Une simple photo se perd dans le fil d'actualité de vos clients.",
    },
    {
      title: 'Un tournage classique coûte cher',
      text: "Équipe, matériel, lieu, montage : produire une vidéo de manière traditionnelle demande un budget et des semaines d'organisation.",
    },
    {
      title: 'La vidéo au téléphone fait amateur',
      text: "Une vidéo mal cadrée, mal montée ou sans son propre donne une image peu sérieuse de votre entreprise, et fait fuir les clients.",
    },
  ],
};

// --- 4. Solution -------------------------------------------------------------

export const SOLUTION = {
  label: 'La solution',
  title: 'La Vidéo Pro IA, pensée par un designer',
  text:
    "Nous combinons l'intelligence artificielle et 6 ans d'expérience en design pour transformer vos éléments existants en une vidéo qui présente votre business de façon claire, moderne et professionnelle.",
  deliverables: [
    'Un script offert, écrit pour votre business',
    'Une voix off en français ou en anglais',
    'Une musique et un montage rythmés',
    'Le format vertical ou horizontal, au choix',
    'Une retouche offerte après livraison',
    `Une livraison dès ${DELIVERY_FASTEST}`,
  ],
  aiTitle: "« Ça ne va pas faire artificiel ? »",
  aiText:
    "C'est la question qu'on nous pose le plus. L'IA n'est qu'un outil : chaque vidéo est dirigée, rythmée et vérifiée par un designer. Le résultat ressemble à votre marque, pas à un robot.",
};

// --- 5. Demos ----------------------------------------------------------------

export const DEMO_SECTION = {
  label: 'Exemples',
  title: 'Voyez ce que ça donne pour un business comme le vôtre',
  intro: 'Choisissez votre secteur et découvrez des vidéos réalisées dans le même esprit.',
  allLabel: 'Tous',
  comingSoon: 'Démo bientôt disponible',
};

// --- 6. Where to use it ------------------------------------------------------

export const USAGE = {
  label: 'Utilisations',
  title: 'Une seule vidéo, partout où sont vos clients',
  intro: 'Votre vidéo est livrée dans les bons formats pour être utilisée sur tous vos supports.',
  items: [
    { icon: 'facebook', title: 'Publicités Facebook & Instagram', text: 'Des annonces qui arrêtent le défilement.' },
    { icon: 'whatsapp', title: 'Statuts WhatsApp', text: 'Touchez directement vos contacts.' },
    { icon: 'tiktok', title: 'TikTok & Reels', text: 'Le format vertical qui génère de la portée.' },
    { icon: 'web', title: 'Votre site web', text: 'Présentez votre activité dès la page d’accueil.' },
    { icon: 'screen', title: 'Écrans en boutique', text: 'Captez l’attention sur place.' },
    { icon: 'presentation', title: 'Salons & rendez-vous', text: 'Présentez-vous en 60 secondes chrono.' },
  ] as const,
};

// --- 7. How it works ---------------------------------------------------------

export const STEPS = {
  title: 'Simple de votre côté.',
  titleMuted: 'Rigoureux du nôtre.',
  intro:
    "Vous n'avez rien à filmer. Vous nous envoyez ce que vous avez déjà, nous nous occupons de tout le reste.",
  cta: 'Démarrer maintenant',
  items: [
    "Écrivez-nous sur WhatsApp : parlez-nous de votre business, de votre objectif et de vos clients.",
    "Envoyez vos éléments : logo, photos, textes. Pas de bonnes photos ? On vous accompagne.",
    "Nous créons votre vidéo : script, voix off, musique et montage.",
    `Vous validez, on livre : une retouche est offerte, et votre vidéo arrive sous ${DELIVERY_RANGE} selon l'offre.`,
  ],
};

// --- 8. Comparison -----------------------------------------------------------

export const COMPARISON = {
  label: 'Comparatif',
  title: 'Le rendu pro, sans le prix du tournage',
  columns: ['Tournage classique', 'Vidéo au téléphone', 'Vidéo Pro IA'],
  rows: [
    { criterion: 'Coût', values: ['Élevé', 'Faible', `Dès ${STARTING_PRICE}`] },
    { criterion: 'Délai', values: ['Plusieurs semaines', 'Rapide', DELIVERY_RANGE] },
    { criterion: 'Rendu', values: ['Professionnel', 'Amateur', 'Professionnel'] },
    { criterion: 'Votre effort', values: ['Organisation complète', 'Filmer et monter vous-même', 'Envoyer vos photos'] },
    { criterion: 'Script', values: ['À écrire ou à payer', 'À écrire vous-même', 'Offert'] },
  ],
  // true = good, false = bad, null = neutral; one value per column, per row.
  scores: [
    [false, true, true],
    [false, true, true],
    [true, false, true],
    [false, false, true],
    [false, false, true],
  ] as (boolean | null)[][],
};

// --- 9. Pricing --------------------------------------------------------------
// Prices from the client's offer sheet. The deposit (50 %) and the pack
// savings are calculated on the page from these numbers.
//
// Each offer has one or more `variants` (durations). When there are several,
// the card shows a 30 s / 1 min switch. For packs, `singlePrice` is the price
// of one video of the same duration, used to show the saving.

export interface OfferVariant {
  duration: string;
  price: number;
  singlePrice?: number;
}

export interface Offer {
  name: string;
  tagline: string;
  badge?: string;
  highlight?: boolean;
  variants: OfferVariant[];
  features: string[];
}

export interface OfferCategory {
  id: string;
  label: string;
  description: string;
  delivery: string;
  offers: Offer[];
}

export const PRICING = {
  label: 'Offres',
  title: 'Des prix clairs, sans surprise',
  intro: 'Vous ne payez que 50 % pour démarrer. Le solde, à la livraison de votre vidéo.',
  categories: [
    {
      id: 'spot',
      label: 'Spots publicitaires',
      description: 'Une publicité montée, rythmée et mise en musique pour présenter votre business ou une offre.',
      delivery: 'Livraison sous 48 à 72 h',
      offers: [
        {
          name: 'Spot 15 s',
          tagline: 'Pour tester la vidéo à petit prix.',
          variants: [{ duration: '15 s', price: 10000 }],
          features: ['Musique', 'Sans voix off'],
        },
        {
          name: 'Spot publicitaire',
          tagline: 'Le format complet pour présenter votre business.',
          badge: 'Recommandé',
          highlight: true,
          variants: [
            { duration: '30 s', price: 25000 },
            { duration: '1 min', price: 45000 },
          ],
          features: ['Voix off en français ou en anglais', 'Musique'],
        },
        {
          name: 'Pack 3 spots',
          tagline: 'Pour une campagne complète, à prix réduit.',
          badge: 'Meilleure économie',
          variants: [
            { duration: '30 s', price: 60000, singlePrice: 25000 },
            { duration: '1 min', price: 115000, singlePrice: 45000 },
          ],
          features: ['3 spots différents', 'Voix off en français ou en anglais', 'Musique'],
        },
      ],
    },
    {
      id: 'ugc',
      label: 'Vidéos UGC',
      // À CONFIRMER: description of what a UGC video is in this offer.
      description: 'Une vidéo au style naturel des créateurs de contenu, qui parle de votre produit comme un client le ferait.',
      delivery: 'Livraison sous 72 h à 5 jours',
      offers: [
        {
          name: 'Vidéo UGC',
          tagline: 'Une vidéo authentique qui inspire confiance.',
          variants: [
            { duration: '30 s', price: 40000 },
            { duration: '1 min', price: 65000 },
          ],
          features: ['Accroche offerte', 'Voix en français ou en anglais'],
        },
        {
          name: 'Pack 3 vidéos UGC',
          tagline: 'Trois angles pour trouver celui qui convertit.',
          badge: 'Meilleure économie',
          highlight: true,
          variants: [
            { duration: '30 s', price: 100000, singlePrice: 40000 },
            { duration: '1 min', price: 170000, singlePrice: 65000 },
          ],
          features: ['3 vidéos différentes', '3 accroches offertes', 'Voix en français ou en anglais'],
        },
      ],
    },
  ] as OfferCategory[],
  included: {
    title: 'Inclus dans toutes les offres',
    items: [
      "Script offert (et l'accroche pour l'UGC)",
      'Format vertical ou horizontal au choix',
      'Voix en français ou en anglais (sauf le spot de 15 s)',
      '1 retouche gratuite',
    ],
  },
  depositLabel: 'Démarrer avec',
  depositNote: 'puis le solde à la livraison',
  totalLabel: 'Prix total',
  savingLabel: 'Économisez',
};

// --- 10. Testimonials --------------------------------------------------------
// À CONFIRMER: replace with real client quotes. The bracketed text is shown on
// the page as-is, so it is obvious these are placeholders.

export const TESTIMONIALS = {
  label: 'Témoignages',
  title: 'Ils ont choisi la vidéo',
  items: [
    { handle: '@client', business: 'Restaurant', text: '[Témoignage client à ajouter]' },
    { handle: '@client', business: 'Boutique', text: '[Témoignage client à ajouter]' },
    { handle: '@client', business: 'Services', text: '[Témoignage client à ajouter]' },
  ],
};

// --- 11. Guarantees ----------------------------------------------------------
// Based on the terms in the client's offer sheet.

export const GUARANTEES = {
  title: 'Vous avancez en toute confiance',
  items: [
    { icon: 'payment', title: '50 % pour démarrer', text: 'Vous payez la moitié à la commande, le solde seulement à la livraison.' },
    { icon: 'revisions', title: '1 retouche offerte', text: 'Un ajustement à faire après livraison ? La première retouche est incluse.' },
    { icon: 'script', title: 'Script offert', text: "Nous écrivons le script (et l'accroche pour l'UGC). Vous n'avez rien à rédiger." },
  ] as const,
};

// --- 12. FAQ -----------------------------------------------------------------
// À CONFIRMER: answers to be validated by the client.

export const FAQ = {
  label: 'FAQ',
  title: 'Vos questions, nos réponses',
  intro: 'Tout ce que vous devez savoir avant de commander votre vidéo.',
  items: [
    {
      question: 'La vidéo va-t-elle avoir l’air artificielle ?',
      answer:
        "Non. L'IA nous permet d'aller plus vite, mais chaque vidéo est dirigée par un designer : script, rythme, couleurs et montage sont pensés pour votre marque.",
    },
    {
      question: "Je n'ai pas de bonnes photos, est-ce un problème ?",
      answer:
        "Pas du tout. Envoyez ce que vous avez, même prises au téléphone. Nous vous conseillons sur les éléments à fournir et nous complétons avec des visuels adaptés.",
    },
    {
      // À CONFIRMER: definition of the UGC offer.
      question: 'Quelle différence entre un spot et une vidéo UGC ?',
      answer:
        "Le spot est une publicité montée avec musique et voix off, idéale pour présenter votre business ou une offre. La vidéo UGC reprend le style naturel des créateurs de contenu : elle parle de votre produit comme le ferait un client satisfait, ce qui inspire confiance sur les réseaux sociaux.",
    },
    {
      question: 'Quels sont les délais de livraison ?',
      answer: 'Sous 48 à 72 h pour un spot publicitaire, et sous 72 h à 5 jours pour une vidéo UGC.',
    },
    {
      question: 'Dans quelles langues peut être la voix off ?',
      answer: 'En français ou en anglais, au choix. Le spot de 15 s est sans voix off, uniquement en musique.',
    },
    {
      question: 'Combien de retouches sont incluses ?',
      answer: 'Une retouche est offerte sur chaque vidéo après la livraison.',
    },
    {
      question: 'Quel format vais-je recevoir ?',
      answer:
        'Vous choisissez à la commande : vertical pour les statuts WhatsApp, TikTok et Reels, ou horizontal pour votre site et YouTube.',
    },
    {
      question: 'La vidéo m’appartient-elle ?',
      answer: 'Oui. Une fois livrée, vous pouvez utiliser votre vidéo librement sur tous vos supports.',
    },
    {
      question: 'Comment se passe le paiement ?',
      answer: "En deux étapes : 50% d'acompte au lancement, et le solde à la livraison de la vidéo.",
    },
  ],
};

// --- 13. Final CTA -----------------------------------------------------------

export const FINAL_CTA = {
  title: 'Votre business mérite d’être vu',
  text: `Écrivez-nous sur WhatsApp. Votre vidéo peut être prête à publier dès ${DELIVERY_FASTEST}.`,
  cta: 'Commander ma vidéo',
};
