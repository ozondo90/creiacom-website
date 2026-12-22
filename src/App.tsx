import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Menu, X, Check, MessageCircle, ArrowUpRight, Play } from 'lucide-react';
import { HeroSlider } from './components/HeroSlider';
import { BrandButton } from './components/BrandButton';
import { FAQItem } from './components/FAQItem';
import { CompanyWorkBand } from './components/CompanyWorkBand';
import { Footer } from './components/Footer';
import {
  HOME_STATS,
  PROJECT_LINK,
  VIDEO_PAGE,
  quoteLink,
  whatsappLink,
  CEDIMEX_POSTER,
  CEDIMEX_VIDEO,
} from './shared/site';

// Texts of this page come from the "Cahier des modifications — Page d'accueil"
// (version 2, 21/12/2026), validated by CRéiACOM: keep them as they are.

// --- Types ---

interface Service {
  id: string;
  name: string;
  number: string;
  description: string;
  tags: string[];
  images: [string, string];
  cta: { label: string; href: string; external: boolean };
}

interface Project {
  id: number;
  /** Client name, shown as the card title. */
  client: string;
  /** Project type, e.g. "Identité visuelle". */
  type: string;
  year?: string;
  image: string;
  description: string;
  challenge: string;
  solution: string;
  results: string;
  services: string[];
  /** Extra images for the project sheet; without it, the cover is reused. */
  gallery?: string[];
}

interface Testimonial {
  text: string;
  name: string;
  company: string;
}

// --- Content ---

const CLD = 'https://res.cloudinary.com/dh9lweo5j/image/upload';
const CLD_VIDEO = 'https://res.cloudinary.com/dh9lweo5j/video/upload';

// Real projects supplied by CRéiACOM (MEDIAS.md). The section and its menu
// link disappear when this list is empty.
const PROJECTS: Project[] = [
  {
    id: 1,
    client: 'Resto Bar Chez Grand P',
    type: 'Identité visuelle',
    image: `${CLD}/v1797844569/hero-restobar-1-ordinateur-1920x1080_eh73qe.webp`,
    description: 'Création de l’identité visuelle complète du Resto Bar Chez Grand P, du logo jusqu’aux supports du quotidien.',
    challenge:
      'Un restaurant-bar a besoin d’être reconnu au premier regard, dans la rue comme sur les réseaux. Chez Grand P voulait une image chaleureuse, forte et facile à décliner sur tous ses supports.',
    solution:
      'Un logo expressif qui évoque la cuisine et la convivialité, porté par un duo noir et orange énergique. L’identité a été pensée dès le départ pour vivre sur le textile, le packaging et la signalétique.',
    results:
      'Une marque cohérente sur chaque point de contact : tenues du personnel, tabliers, boîtes à emporter, kiosque et enseignes. Le client retrouve le même univers partout où il croise Chez Grand P.',
    services: ['Logo', 'Charte graphique', 'Textile', 'Packaging', 'Signalétique'],
  },
  {
    id: 2,
    client: 'Nafixa',
    type: 'Identité visuelle et site web',
    year: '2025',
    image: `${CLD}/v1797851201/brand-identity-nafixa-2025_ywul79.jpg`,
    description: 'Identité visuelle et design de la vitrine en ligne de Nafixa, marque d’appareils de soins personnels.',
    challenge:
      'Nafixa propose des appareils de bien-être (pistolets de massage, tondeuses) sur un marché où la confiance se joue en quelques secondes. La marque devait paraître moderne, fiable et accessible.',
    solution:
      'Une identité claire et lumineuse, des visuels produits soignés et une page d’accueil qui met chaque appareil en valeur, avec un message simple : le bien-être au quotidien.',
    results:
      'Une présentation en ligne professionnelle qui met les produits au premier plan et donne à Nafixa une image à la hauteur de la qualité de ses appareils.',
    services: ['Identité visuelle', 'Web design', 'Visuels produits'],
  },
  {
    id: 3,
    client: 'La GAB',
    type: 'Gadgets personnalisés',
    year: '2025',
    image: `${CLD}/v1797851209/gadgets-gab-2025_itw9os.jpg`,
    description: 'Conception d’une gamme de gadgets personnalisés pour La Générale des Assurances du Bénin.',
    challenge:
      'Un assureur doit rester présent dans l’esprit de ses clients et partenaires bien après le rendez-vous. La GAB voulait des objets utiles, qui portent sa marque avec fierté.',
    solution:
      'Une gamme complète aux couleurs de la marque, bleu et jaune : carnets, tapis de souris, parapluies, polos, gourdes, casquettes, clés USB et stylos, tous déclinés de façon cohérente.',
    results:
      'Des objets que l’on garde et que l’on utilise chaque jour, qui font voyager la marque GAB au bureau, dans la rue et lors des événements.',
    services: ['Goodies', 'Objets publicitaires', 'Textile', 'Mockups'],
  },
  {
    id: 4,
    client: 'AGS (Ashley Global & Services)',
    type: 'Gadgets personnalisés',
    year: '2023',
    image: `${CLD}/v1797851207/gadgets-ags-2023-v2_qbec5a.jpg`,
    description: 'Gadgets et supports événementiels personnalisés pour Ashley Global & Services.',
    challenge:
      'AGS avait besoin d’une présence visible et cohérente, aussi bien sur le terrain lors de ses événements qu’au quotidien auprès de ses équipes et partenaires.',
    solution:
      'Une déclinaison de la marque sur des supports variés : drapeaux, kakémonos, tente événementielle, tabliers, casquettes, t-shirts, mugs, stylos et sacs, avec un motif graphique commun.',
    results: 'Une marque reconnaissable d’un seul coup d’œil, du stand événementiel jusqu’aux objets du quotidien.',
    services: ['Goodies', 'Supports événementiels', 'Textile', 'Objets publicitaires'],
  },
];

/** « [Type de projet] pour [nom du client] » */
const projectAlt = (p: Project) => `${p.type} pour ${p.client}`;
const projectMeta = (p: Project) => [p.type, p.year].filter(Boolean).join(' · ');

const SERVICES: Service[] = [
  {
    id: 'video',
    name: 'Vidéo publicitaire',
    number: '01',
    description: 'Spots publicitaires et vidéos témoignage (UGC) pour vos réseaux sociaux, votre site et vos écrans.',
    tags: ['Spot publicitaire', 'Vidéo témoignage (UGC)', 'Vidéo de présentation'],
    images: [
      `${CLD_VIDEO}/so_12,c_fill,ar_4:5,g_auto/v1797851283/Cedimex_spot_16x9_v5_ldow5k.jpg`,
      `${CLD_VIDEO}/so_2,c_fill,ar_4:5,g_auto/v1797851283/Cedimex_spot_16x9_v5_ldow5k.jpg`,
    ],
    cta: { label: 'Voir les offres vidéo', href: VIDEO_PAGE, external: false },
  },
  {
    id: 'branding',
    name: 'Identité visuelle et logo',
    number: '02',
    description: 'Nous créons des identités visuelles construites pour durer, qui reflètent ce que votre marque a de plus fort.',
    tags: ['Création de logo', 'Charte graphique', 'Visuels pour réseaux sociaux', 'Refonte de marque'],
    images: [
      `${CLD}/v1797844569/hero-restobar-2-ordinateur-1920x1080_lmp2hb.webp`,
      `${CLD}/v1797844569/hero-restobar-1-ordinateur-1920x1080_eh73qe.webp`,
    ],
    cta: { label: 'Demander un devis', href: quoteLink('Identité visuelle et logo'), external: true },
  },
  {
    id: 'web',
    name: 'Sites web et applications',
    number: '03',
    description: 'Des sites web et des applications à l’image de votre marque, pensés d’abord pour vos clients sur téléphone.',
    tags: ['Site web', 'Application', 'Vidéo de présentation de votre site ou de votre application'],
    images: [
      `${CLD}/v1797851201/brand-identity-nafixa-2025_ywul79.jpg`,
      `${CLD}/v1797927372/hero-bureau-ordinateur-1920x1080_thob8w.webp`,
    ],
    cta: { label: 'Demander un devis', href: quoteLink('Sites web et applications'), external: true },
  },
  {
    id: 'gadgets',
    name: 'Gadgets personnalisés',
    number: '04',
    description: 'Des objets à votre image que vos clients gardent et utilisent, même en petite quantité.',
    tags: [],
    images: [
      `${CLD}/v1797844569/hero-creiacom-ordinateur-1920x1080_jbj12c.webp`,
      `${CLD}/v1797851199/apercu-galerie_b9bg3g.jpg`,
    ],
    cta: { label: 'Demander un devis', href: quoteLink('Gadgets personnalisés'), external: true },
  },
  {
    id: 'textile',
    name: 'Textile personnalisé',
    number: '05',
    description: 'Tenues et textiles aux couleurs de votre marque, pour votre équipe et vos événements.',
    tags: [],
    images: [
      `${CLD}/v1797850494/hero-textile-ordinateur-1920x1080_ug8p5u.webp`,
      `${CLD}/v1797931579/hero-textile-4panneaux-mobile-1080x1350_ujzb4g.webp`,
    ],
    cta: { label: 'Demander un devis', href: quoteLink('Textile personnalisé'), external: true },
  },
];

// Hidden while empty. Same texts as on the Vidéo Pro IA page, validated by
// each client: { text: '…', name: 'Prénom Nom', company: 'Cédimex' }
const TESTIMONIALS: Testimonial[] = [];

const FAQ_ITEMS: { question: string; answer: React.ReactNode }[] = [
  {
    question: 'Combien coûte une vidéo publicitaire ?',
    answer: (
      <>
        Nos vidéos publicitaires commencent à 20 000 F pour 20 secondes. Le script est offert et vous le validez avant la création.
        Tous les prix sont sur notre{' '}
        <a href={VIDEO_PAGE} className="text-brand-accent underline underline-offset-2 hover:text-brand-primary">
          page vidéo publicitaire
        </a>
        .
      </>
    ),
  },
  {
    question: 'Créez-vous des sites web et des applications ?',
    answer:
      'Oui. Nous concevons des sites web et des applications à l’image de votre marque, avec un design pensé pour le téléphone. Chaque projet fait l’objet d’un devis gratuit sur WhatsApp.',
  },
  {
    question: 'Où êtes-vous situés ?',
    answer: 'Notre studio est à Abomey-Calavi. Nous travaillons avec des entreprises de tout le Bénin, à distance sur WhatsApp.',
  },
  {
    question: 'Comment se passe une collaboration avec vous ?',
    answer:
      'Nous commençons par une phase de découverte pour comprendre vos besoins, suivie d’une proposition stratégique, du design itératif, et enfin de la livraison finale de vos fichiers.',
  },
  {
    question: 'Combien de temps faut-il pour créer une identité visuelle complète ?',
    answer:
      'Généralement, une identité visuelle complète prend entre 2 et 4 semaines, selon la complexité du projet et la réactivité des échanges.',
  },
  {
    question: 'Est-ce que je peux commander un seul service ou dois-je prendre un pack complet ?',
    answer:
      'Absolument. Vous pouvez choisir un service spécifique comme la création de logo, ou un pack complet de branding selon vos besoins actuels.',
  },
  {
    question: 'Combien de modifications sont incluses dans une prestation ?',
    answer:
      'Nous incluons généralement 2 à 3 cycles de révisions majeures pour garantir que le résultat final correspond parfaitement à vos attentes.',
  },
  {
    question: 'Est-ce que vous travaillez avec des particuliers ou uniquement des entreprises ?',
    answer:
      'Nous travaillons principalement avec des entreprises (TPE, PME, start-up) et des créateurs, mais nous acceptons aussi des projets de particuliers selon le besoin.',
  },
  {
    question: 'Quels fichiers vais-je recevoir à la livraison ?',
    answer:
      'Vous recevrez tous les fichiers sources (AI, EPS), des versions haute résolution (PNG, JPG) et un guide d’utilisation de la marque.',
  },
  {
    question: 'Est-ce que vous pouvez personnaliser des gadgets en petite quantité ?',
    answer:
      'Oui, nous avons des solutions pour la personnalisation premium, même en petites séries, pour préserver l’aspect exclusif de votre marque.',
  },
  {
    question: 'Comment se passe le paiement ?',
    answer: 'En deux étapes : 50 % d’acompte au lancement, et le solde à la livraison.',
  },
];

// --- Shared bits ---

const EASE = [0.22, 1, 0.36, 1] as const;

const Eyebrow = ({ children, dark = false }: { children: string; dark?: boolean }) => (
  <span
    className={`block font-mono text-[13px] uppercase tracking-[0.15em] font-bold mb-6 ${
      dark ? 'text-brand-white-warm/75' : 'text-brand-primary/70'
    }`}
  >
    {children}
  </span>
);

const H2 = ({ children, dark = false, className = '' }: { children: string; dark?: boolean; className?: string }) => (
  <h2 className={`text-display-sm leading-[1.1] ${dark ? 'text-brand-white-warm' : 'text-brand-primary'} ${className}`}>
    {children}
    {/[.?!»}]$/.test(children.trim()) ? null : <span className="text-brand-accent">.</span>}
  </h2>
);

const ProjectButton = ({ label = 'Discuter de mon projet', size = 'md' as 'sm' | 'md' | 'lg', className = '' }) => (
  <BrandButton label={label} variant="accent" size={size} href={PROJECT_LINK} external icon={MessageCircle} className={className} />
);

/** Orange volumetric halo defined in index.css. */
const Halo = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-70" aria-hidden>
    <div className="halo-core" />
    <div className="halo-ray halo-ray-1" />
    <div className="halo-ray halo-ray-2" />
    <div className="halo-ray halo-ray-3" />
    <div className="halo-grain" />
  </div>
);

// --- Navbar ---

const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Vidéo publicitaire', href: VIDEO_PAGE },
  { label: 'Services', href: '#services' },
  // Hidden while the section is empty.
  ...(PROJECTS.length > 0 ? [{ label: 'Réalisations', href: '#realisations' }] : []),
  { label: 'FAQ', href: '#faq' },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  // Starts transparent, begins fading at ~70px of scroll and completes by 100px
  const navBg = useTransform(scrollY, [0, 70, 100], ['rgba(5, 5, 5, 0)', 'rgba(5, 5, 5, 0)', 'rgba(5, 5, 5, 0.95)']);
  const navShadow = useTransform(scrollY, [0, 70, 100], ['none', 'none', '0 4px 20px rgba(0, 0, 0, 0.2)']);
  const navBlur = useTransform(scrollY, [0, 70, 100], ['blur(0px)', 'blur(0px)', 'blur(12px)']);

  return (
    <motion.header
      style={{ backgroundColor: navBg, boxShadow: navShadow, backdropFilter: navBlur, WebkitBackdropFilter: navBlur }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-24 flex items-center border-b border-white/0 max-lg:!bg-brand-primary max-lg:!backdrop-blur-none"
    >
      <div className="container-custom w-full flex items-center justify-between">
        <div className="w-[180px]">
          <a href="#accueil" className="font-display font-bold text-[18px] tracking-[0.08em] text-brand-white-warm" aria-label="CRéiACOM, accueil">
            CR{'{'}<span className="text-brand-accent lowercase">éi</span>{'}'}ACOM
          </a>
        </div>

        <nav className="hidden lg:flex flex-1 justify-center items-center gap-10" aria-label="Menu principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`${link.href === VIDEO_PAGE ? 'text-brand-accent hover:text-brand-white-warm' : 'text-brand-white-warm hover:text-brand-accent'} transition-colors font-sans text-[15px]`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="w-[180px] flex justify-end items-center gap-6">
          <div className="hidden lg:block">
            <BrandButton label="Contact" variant="accent" href={PROJECT_LINK} external icon={MessageCircle} />
          </div>

          <button
            className="lg:hidden text-brand-white-warm"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-brand-primary z-[60] pt-32 px-6"
          >
            <nav className="flex flex-col gap-7 text-center" aria-label="Menu principal">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`text-display-md ${link.href === VIDEO_PAGE ? 'text-brand-accent' : 'text-brand-white-warm'}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <BrandButton
                label="Contact"
                variant="accent"
                className="mt-6 mx-auto"
                href={PROJECT_LINK}
                external
                icon={MessageCircle}
                onClick={() => setIsMenuOpen(false)}
              />
            </nav>
            <button className="absolute top-8 right-6 text-brand-white-warm" onClick={() => setIsMenuOpen(false)} aria-label="Fermer le menu">
              <X className="w-8 h-8" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

// --- 1. Hero ---

const Hero = () => (
  <section id="accueil" className="relative h-screen min-h-[640px] bg-black">
    <HeroSlider />
  </section>
);

// --- 3. Featured offer: the ad video ---

const FeaturedOffer = () => {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="offre-phare" className="relative section-padding-fluid bg-brand-primary overflow-hidden">
      <Halo />
      <div className="container-fluid relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <Eyebrow dark>Notre offre phare</Eyebrow>
            <H2 dark className="mb-6">Votre vidéo publicitaire prête en 48 h, sans tournage</H2>
            <p className="text-brand-white-warm/80 font-sans font-light text-[16px] md:text-[18px] leading-relaxed mb-8 max-w-xl">
              Envoyez vos photos et votre logo sur WhatsApp. Nous écrivons le script, vous le validez, puis nous créons une vidéo prête pour
              vos statuts WhatsApp, Facebook et TikTok.
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-3 mb-10">
              {['Dès 20 000 F', 'Prête dès 48 h', 'Script validé par vous'].map((m) => (
                <li key={m} className="flex items-center gap-2 font-mono text-[13px] uppercase tracking-[0.1em] text-brand-white-warm/85">
                  <Check className="w-3.5 h-3.5 text-brand-accent stroke-[3]" aria-hidden />
                  {m}
                </li>
              ))}
            </ul>
            <BrandButton label="Découvrir la vidéo publicitaire" variant="accent" size="lg" href={VIDEO_PAGE} />
          </div>

          {/* Demo video: plays on click, with sound */}
          <div className="relative aspect-video rounded-[32px] overflow-hidden border border-brand-white-warm/10 shadow-2xl bg-black">
            {playing ? (
              <video src={CEDIMEX_VIDEO} poster={CEDIMEX_POSTER} controls autoPlay playsInline className="w-full h-full object-contain" />
            ) : (
              <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 w-full h-full" aria-label="Lire la vidéo publicitaire Cédimex">
                <img
                  src={CEDIMEX_POSTER}
                  alt="Vidéo publicitaire pour Cédimex"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-brand-primary/70 via-transparent to-transparent" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-20 h-20 rounded-full bg-brand-white-warm text-brand-primary flex items-center justify-center transition-all duration-500 group-hover:bg-brand-accent group-hover:text-brand-white-warm">
                    <Play className="w-7 h-7 fill-current ml-1" />
                  </span>
                </span>
                <span className="absolute left-6 bottom-6 font-mono text-[13px] uppercase tracking-[0.15em] text-brand-white-warm">
                  Vidéo publicitaire · Cédimex
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// --- 4. Services ---

const Services = () => {
  const [activeService, setActiveService] = useState(SERVICES[0]);

  return (
    <section id="services" className="section-padding-fluid bg-white overflow-hidden scroll-mt-24">
      <div className="container-fluid">
        <div className="flex flex-col md:flex-row md:items-end justify-between items-start mb-16 gap-8">
          <div className="max-w-2xl">
            <H2>Nos services de design et de communication visuelle</H2>
          </div>
          <div className="max-w-[440px] md:text-right">
            <p className="text-brand-primary/70 text-[16px] font-sans leading-relaxed mb-4">
              Une seule équipe pour l’image de votre marque : du logo au site web, en passant par la vidéo.
            </p>
            <a
              href={VIDEO_PAGE}
              className="inline-flex items-center gap-2 font-sans font-semibold text-[15px] text-brand-accent hover:text-brand-primary transition-colors"
            >
              Découvrir nos vidéos publicitaires <ArrowRight className="w-4 h-4" aria-hidden />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-10 lg:gap-24 items-stretch h-full">
          {/* Left column — service list */}
          <div className="flex flex-col" role="tablist" aria-label="Nos services">
            <div className="space-y-10">
              {SERVICES.map((service) => {
                const isActive = activeService.id === service.id;
                return (
                  <button
                    key={service.id}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveService(service)}
                    className="group flex items-center gap-6 w-full text-left transition-all duration-500"
                  >
                    <motion.div animate={{ color: isActive ? '#FF5C1A' : 'rgba(28, 28, 28, 0.35)', scale: isActive ? 1.1 : 1 }}>
                      <ArrowRight className="w-5 h-5 transition-colors duration-500" />
                    </motion.div>

                    <div className="relative">
                      <h3
                        className={`text-heading-lg font-display font-bold leading-[1.05] transition-all duration-500 ${
                          isActive ? 'text-brand-primary opacity-100' : 'text-brand-primary opacity-40 group-hover:opacity-60'
                        }`}
                      >
                        {service.name}
                      </h3>
                      {isActive && (
                        <motion.div
                          layoutId="activeUnderline"
                          className="absolute -bottom-1 left-0 h-[3px] bg-brand-accent rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: '100%' }}
                          transition={{ duration: 0.6, ease: EASE }}
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right column — active service */}
          <div className="flex flex-col relative h-full" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="space-y-6 h-full flex flex-col"
              >
                <div className="grid grid-cols-2 gap-1 overflow-hidden rounded-[32px]">
                  {activeService.images.map((src, i) => (
                    <div key={i} className="aspect-[4/5] overflow-hidden">
                      <img
                        src={src}
                        alt={i === 0 ? `${activeService.name} — exemple de réalisation CRéiACOM` : ''}
                        loading="lazy"
                        className="w-full h-full object-cover grayscale-[0.5] hover:grayscale-0 transition-all duration-700"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ))}
                </div>

                <p className="text-brand-primary/75 text-[16px] font-sans font-light leading-relaxed max-w-lg">{activeService.description}</p>

                {activeService.tags.length > 0 && (
                  <ul className="flex flex-wrap items-center gap-2">
                    {activeService.tags.map((tag) => (
                      <li
                        key={tag}
                        className="px-4 py-1.5 rounded-full border border-brand-primary/15 text-brand-primary/75 text-[14px] font-sans font-medium"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}

                <div>
                  <BrandButton
                    label={activeService.cta.label}
                    variant="primary"
                    size="md"
                    href={activeService.cta.href}
                    external={activeService.cta.external}
                    icon={activeService.cta.external ? MessageCircle : ArrowRight}
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- 5. Projects ---

const ProjectModal = ({ project, onClose }: { project: Project | null; onClose: () => void }) => (
  <AnimatePresence>
    {project && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-brand-primary/95 backdrop-blur-xl overflow-y-auto"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={project.client}
      >
        <button
          onClick={onClose}
          className="fixed top-6 right-6 md:top-10 md:right-10 z-[120] w-10 h-10 md:w-12 md:h-12 rounded-full bg-brand-accent text-brand-white-warm flex items-center justify-center hover:rotate-90 hover:scale-110 active:scale-95 transition-all duration-500 shadow-[0_0_30px_rgba(255,94,31,0.3)] group"
          aria-label="Fermer"
        >
          <X className="w-5 h-5 md:w-6 md:h-6 group-hover:stroke-[2.5px] transition-all" />
        </button>

        <div className="min-h-screen flex items-start justify-center p-4 md:p-8 lg:p-12">
          <motion.div
            initial={{ y: 50, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 50, opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-6xl bg-white rounded-[32px] overflow-hidden shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cover */}
            <div className="relative w-full min-h-[50vh] md:min-h-[60vh] bg-[#F7F7F7] overflow-hidden flex items-end">
              <img src={project.image} alt={projectAlt(project)} className="absolute inset-0 w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-brand-primary/20 to-transparent" />
              <div className="relative w-full p-8 md:p-16 lg:p-20">
                <span className="font-mono text-[13px] text-brand-accent uppercase tracking-[0.15em] font-bold mb-4 block">{projectMeta(project)}</span>
                <h2 className="text-display-sm md:text-display-md text-white leading-[1.1] font-bold">{project.client}</h2>
              </div>
            </div>

            <div className="p-8 md:p-16 lg:p-20">
              <div className="max-w-5xl mx-auto">
                <p className="text-brand-primary font-sans font-light text-2xl md:text-3xl leading-[1.3] tracking-tight mb-16">{project.description}</p>

                {/* Info bar */}
                <dl className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24 p-8 md:p-12 bg-[#F9F9F9] rounded-2xl">
                  <div>
                    <dt className="font-mono text-[13px] text-brand-primary/70 uppercase font-bold tracking-widest mb-2">Client</dt>
                    <dd className="font-sans font-medium text-brand-primary">{project.client}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[13px] text-brand-primary/70 uppercase font-bold tracking-widest mb-2">Année</dt>
                    <dd className="font-sans font-medium text-brand-primary">{project.year ?? '—'}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="font-mono text-[13px] text-brand-primary/70 uppercase font-bold tracking-widest mb-4">Services fournis</dt>
                    <dd className="flex flex-wrap gap-2">
                      {project.services.map((service) => (
                        <span key={service} className="px-3 py-1 rounded-full bg-white border border-brand-primary/10 text-brand-primary/75 text-[13px] font-sans">
                          {service}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>

                {/* Case study */}
                <div className="space-y-24 mb-24">
                  {[
                    { n: '01', title: 'Le défi', text: project.challenge, img: project.gallery?.[0] },
                    { n: '02', title: 'La solution', text: project.solution, img: project.gallery?.[1] },
                    { n: '03', title: 'L’impact', text: project.results, img: project.gallery?.[2] },
                  ].map((block, i) => (
                    <div key={block.n} className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                      <div className={`space-y-6 ${i % 2 === 0 ? 'order-2 md:order-1' : 'order-2'}`}>
                        <h3 className="text-xl md:text-2xl font-bold text-brand-primary flex items-center gap-3">
                          <span className="w-8 h-8 rounded-full bg-brand-accent/10 text-brand-accent flex items-center justify-center text-xs" aria-hidden>
                            {block.n}
                          </span>
                          {block.title}
                        </h3>
                        <p className="text-brand-primary/75 leading-relaxed font-light text-lg">{block.text}</p>
                      </div>
                      <div className={`rounded-2xl overflow-hidden aspect-video bg-[#F7F7F7] shadow-sm ${i % 2 === 0 ? 'order-1 md:order-2' : 'order-1'}`}>
                        <img src={block.img || project.image} alt="" loading="lazy" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Gallery, when the project has more images */}
                {project.gallery && project.gallery.length > 0 && (
                  <div className="mb-24">
                    <h3 className="font-mono text-[13px] text-brand-primary/70 uppercase font-bold tracking-widest mb-10">Exploration visuelle</h3>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                      {project.gallery.map((img, idx) => (
                        <div key={idx} className="aspect-square overflow-hidden rounded-2xl bg-[#F7F7F7] border border-brand-primary/5">
                          <img src={img} alt={`${projectAlt(project)}, visuel ${idx + 1}`} loading="lazy" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-16 border-t border-brand-primary/5 flex flex-col items-center text-center">
                  <h3 className="text-display-sm text-brand-primary mb-10 font-bold leading-tight">Vous avez un projet similaire en tête ?</h3>
                  <ProjectButton size="lg" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

const Projects = ({ onProjectSelect }: { onProjectSelect: (project: Project) => void }) => {
  if (PROJECTS.length === 0) return null;

  return (
    <section id="realisations" className="section-padding-fluid bg-white scroll-mt-24">
      <div className="container-fluid">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-8">
          <H2>Nos réalisations pour des marques béninoises</H2>
          <div className="shrink-0">
            <BrandButton label="Voir nos vidéos publicitaires" variant="primary" size="md" href={VIDEO_PAGE} />
          </div>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {PROJECTS.map((project, i) => (
            <motion.li
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <button type="button" className="group text-left w-full" onClick={() => onProjectSelect(project)}>
                <div className="relative aspect-[4/3] rounded-[14px] overflow-hidden bg-white border border-[#E8E8E8] mb-6 shadow-sm">
                  <img
                    src={project.image}
                    alt={projectAlt(project)}
                    loading="lazy"
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-brand-accent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 text-brand-white-warm shadow-lg" aria-hidden>
                    <ArrowUpRight className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="text-heading-md text-brand-primary mb-1">{project.client}</h3>
                <p className="font-sans text-[15px] text-brand-primary/70">{projectMeta(project)}</p>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

// --- 6. Why design matters ---

const WhyDesignMatters = () => {
  const problems = [
    'Vos clients doutent de votre sérieux avant même de vous écrire.',
    'Vos publications passent inaperçues dans leur fil d’actualité.',
    'Ils comparent vos prix et négocient à la baisse.',
    'Un concurrent mieux présenté remporte le client.',
  ];

  const solutions = [
    'Votre crédibilité s’installe dès le premier regard.',
    'Vos publications arrêtent le défilement et donnent envie de vous écrire.',
    'Vous défendez vos prix plus facilement.',
    'Vos clients se souviennent de vous et vous recommandent.',
  ];

  return (
    <section id="pourquoi" className="section-padding-fluid bg-[#F7F7F7]">
      <div className="container-fluid">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div className="max-w-xl">
            <H2>Pourquoi un design professionnel fait vendre</H2>
          </div>
          <div className="max-w-sm md:text-right">
            <p className="text-brand-primary/70 font-sans font-light text-[16px] leading-relaxed">
              Ce que vos clients voient de vous décide s’ils vous font confiance, avant même le premier échange.
            </p>
          </div>
        </div>

        <div className="md:border md:border-dashed md:border-brand-primary/10 md:rounded-[48px] md:bg-white md:shadow-sm p-0 md:p-12 lg:p-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 items-start">
            <div className="flex flex-col">
              <h3 className="font-sans font-medium text-brand-primary/70 text-[18px] text-center mb-8">Avec un visuel amateur</h3>
              <div className="border border-dashed border-brand-primary/10 rounded-[32px] p-6 md:p-8 bg-transparent flex-grow">
                <ul className="space-y-8">
                  {problems.map((item) => (
                    <li key={item} className="flex items-start gap-5">
                      <div className="shrink-0 w-6 h-6 rounded-full bg-[#FF5C1A]/10 flex items-center justify-center text-[#FF5C1A] mt-0.5" aria-hidden>
                        <X className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <p className="text-brand-primary font-sans font-light leading-relaxed text-[16px]">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col">
              <h3 className="font-sans font-bold text-brand-accent text-[18px] text-center mb-8">Avec un visuel professionnel</h3>
              <div className="p-6 md:p-10 lg:p-12 bg-brand-primary rounded-[32px] shadow-2xl flex-grow">
                <ul className="space-y-8">
                  {solutions.map((item) => (
                    <li key={item} className="flex items-start gap-5">
                      <div className="shrink-0 w-6 h-6 rounded-full bg-brand-accent flex items-center justify-center text-brand-white-warm shadow-[0_2px_10px_rgba(255,92,26,0.3)]" aria-hidden>
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                      <p className="text-brand-white-warm font-sans font-medium leading-relaxed text-[16px]">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- 7. Process ---

const Process = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: 'Vous nous écrivez.',
      text: 'Partagez votre projet, vos objectifs et l’univers de votre marque sur WhatsApp. Nous définissons ensemble la bonne direction.',
    },
    {
      title: 'Nous créons, vous validez.',
      text: 'Nous préparons les propositions et vous les soumettons. Vous donnez votre avis, nous ajustons.',
    },
    {
      title: 'Vous recevez vos fichiers.',
      text: 'Vos fichiers finaux sont livrés dans les formats dont vous avez besoin, prêts à être utilisés partout.',
    },
  ];

  return (
    <section id="processus" className="section-padding-fluid bg-brand-primary overflow-hidden">
      <div className="container-fluid">
        <div className="border border-dashed border-brand-white-warm/20 rounded-[48px] overflow-hidden">
          <div className="grid grid-cols-12 items-stretch">
            <div className="col-span-12 md:col-span-4 p-8 md:p-12 flex flex-col items-start text-left lg:border-r border-dashed border-brand-white-warm/20">
              <Eyebrow dark>Comment nous travaillons</Eyebrow>
              <h2 className="text-display-sm font-bold text-brand-white-warm leading-[1.1] mb-8 w-full">Comment se passe un projet avec CRéiACOM ?</h2>
              <div className="hidden lg:block mt-auto">
                <ProjectButton />
              </div>
            </div>

            <ol className="col-span-12 md:col-span-8 py-8 px-4 md:py-12 md:px-8 lg:p-12 flex flex-col justify-center items-center space-y-4">
              {steps.map((step, i) => {
                const isActive = activeStep === i;
                return (
                  <motion.li
                    key={step.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    onMouseEnter={() => setActiveStep(i)}
                    onClick={() => setActiveStep(i)}
                    className="relative w-full max-w-xl cursor-default list-none"
                  >
                    <motion.div
                      layout
                      initial={false}
                      animate={{
                        backgroundColor: isActive ? 'rgba(255, 255, 255, 1)' : 'rgba(255, 255, 255, 0)',
                        borderColor: isActive ? 'rgba(245, 240, 232, 0.1)' : 'rgba(245, 240, 232, 0.12)',
                        boxShadow: isActive ? '0 25px 50px -12px rgba(0, 0, 0, 0.3)' : '0 0px 0px rgba(0,0,0,0)',
                      }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className={`relative flex items-center min-h-[110px] rounded-[32px] ml-8 md:ml-10 border pl-10 md:pl-12 pr-5 md:pr-7 py-5 transition-colors duration-300 ${
                        isActive ? 'text-brand-primary' : 'text-brand-white-warm/80'
                      }`}
                    >
                      {/* Step number, always visible */}
                      <span
                        aria-hidden
                        className={`absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center z-20 border-[6px] border-brand-primary font-display font-bold text-sm md:text-base transition-colors duration-300 ${
                          isActive ? 'bg-brand-accent text-white shadow-xl' : 'bg-brand-surface text-brand-white-warm'
                        }`}
                      >
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-display font-bold text-[18px] md:text-[20px] leading-tight mb-1">
                          <span className="sr-only">Étape {i + 1} : </span>
                          {step.title}
                        </h3>
                        <p className="font-sans font-light leading-relaxed text-[16px] md:text-[17px]">{step.text}</p>
                      </div>
                    </motion.div>
                  </motion.li>
                );
              })}

              <li className="lg:hidden w-full max-w-xl mt-6 flex justify-center list-none">
                <ProjectButton />
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- 8. Testimonials (hidden until CRéiACOM provides validated texts) ---

const Testimonials = () => {
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section id="temoignages" className="section-padding-fluid bg-white">
      <div className="container-fluid">
        <H2 className="mb-12">Ce que nos clients disent de nous</H2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="bg-white border-2 border-dashed border-gray-100 rounded-[24px] p-6 flex gap-5 items-start">
              <div aria-hidden className="shrink-0 w-14 h-14 rounded-full bg-brand-primary text-brand-accent flex items-center justify-center font-display font-bold text-[20px] uppercase">
                {t.company.charAt(0)}
              </div>
              <div className="flex flex-col gap-2">
                <blockquote className="text-brand-primary font-sans font-bold text-[17px] leading-[1.3] tracking-tight">{t.text}</blockquote>
                <figcaption className="text-brand-primary/70 font-sans text-[15px]">
                  {t.name} · {t.company}
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- 9. About ---

const About = () => (
  <section id="a-propos" className="section-padding-fluid bg-[#F7F7F7] scroll-mt-24">
    <div className="container-fluid">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <Eyebrow>Qui sommes-nous</Eyebrow>
          <H2>Un studio de design à Abomey-Calavi</H2>
        </div>
        <p className="lg:col-span-7 text-brand-primary/80 font-sans font-light text-[18px] md:text-[20px] leading-relaxed">
          CRéiACOM est un studio de design basé à Abomey-Calavi. Depuis plus de 6 ans, nous créons l’identité visuelle, les sites web, les
          applications et les vidéos de commerces, d’écoles et d’entreprises au Bénin. Notre conviction : une marque n’a pas besoin d’un gros
          budget pour paraître professionnelle, elle a besoin d’un design juste. Tout se passe sur WhatsApp, où que vous soyez dans le pays.
        </p>
      </div>
    </div>
  </section>
);

// --- 10. FAQ ---

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding-fluid bg-white scroll-mt-24">
      <div className="container-fluid">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-start">
          <div className="flex flex-col lg:sticky lg:top-32 lg:col-span-5">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" aria-hidden />
              <span className="font-mono text-[13px] uppercase font-bold text-brand-primary/70 tracking-[0.15em]">FAQ</span>
            </div>
            <H2 className="mb-6">Vos questions sur nos services de design</H2>
            <p className="text-brand-primary/70 text-[16px] leading-relaxed max-w-sm mb-8">
              Des réponses claires et directes pour vous aider à démarrer votre projet en toute confiance.
            </p>
            <div>
              <BrandButton
                label="Poser une question"
                variant="primary"
                size="sm"
                href={whatsappLink('Bonjour CRéiACOM, j’ai une question sur vos services.')}
                external
                icon={MessageCircle}
              />
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-7">
            {FAQ_ITEMS.map((item, index) => (
              <FAQItem
                key={item.question}
                item={item}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex((prev) => (prev === index ? null : index))}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// --- 11. Final call to action ---

const FinalCTA = () => (
  <section className="relative bg-brand-primary overflow-hidden py-24 lg:py-32 border-b border-brand-white-warm/5">
    <Halo />
    <div className="container-custom relative z-10 flex flex-col items-center text-center">
      <h2 className="text-display-lg text-brand-white-warm max-w-4xl mb-6 break-words w-full">
        <span className="text-brand-accent">{'{'}</span> Parlons de votre marque <span className="text-brand-accent">{'}'}</span>
      </h2>
      <p className="text-brand-white-warm/80 font-sans font-light text-[16px] md:text-[18px] leading-relaxed max-w-xl mb-10">
        Dites-nous ce que vous voulez faire passer. Nous vous répondons sur WhatsApp avec une première idée.
      </p>
      <ProjectButton size="lg" />
    </div>
  </section>
);

// --- Page (section order from the cahier, section 2) ---

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="selection:bg-brand-accent selection:text-brand-white-warm font-sans bg-brand-primary">
      <Navbar />
      <main>
        <Hero />
        <CompanyWorkBand stats={HOME_STATS} />
        <FeaturedOffer />
        <Services />
        <Projects onProjectSelect={setSelectedProject} />
        <WhyDesignMatters />
        <Process />
        <Testimonials />
        <About />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
