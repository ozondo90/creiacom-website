import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import { 
  ArrowRight, 
  Menu, 
  X, 
  Check, 
  Mail, 
  Calendar, 
  Linkedin, 
  Github, 
  Zap, 
  MessageCircle, 
  Smile, 
  ArrowUpRight,
  ChevronRight,
  ChevronDown,
  Instagram,
  Plus,
  Twitter,
  Facebook,
  Music2,
  Youtube,
  Play
} from 'lucide-react';
import { HeroSlider } from './components/HeroSlider';
import { Loader } from './components/Loader';
import { BrandButton } from './components/BrandButton';
import { FAQItem } from './components/FAQItem';
import { CompanyWorkBand } from './components/CompanyWorkBand';
import { Footer } from './components/Footer';
import { PROJECT_LINK, whatsappLink } from './shared/contact';
import { cldPoster, cldSrcSet, cldVideo } from './shared/cloudinary';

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
  title: string;
  category: string;
  image: string;
  discipline: 'branding' | 'gadgets' | 'video';
  description?: string;
  client?: string;
  date?: string;
  services?: string[];
  gallery?: string[];
  challenge?: string;
  solution?: string;
  results?: string;
}

// --- Constants ---

const CLD = 'https://res.cloudinary.com/dh9lweo5j/image/upload';

// Each project has one image for now: the "Défi / Solution / Impact" blocks
// reuse the cover. Add a `gallery` array to show more images in the project sheet.
/** Alt text of the cahier: « [Type de projet] pour [nom du client] » */
const projectAlt = (p: Project) => `${p.category.split(' · ')[0]} pour ${p.title}`;

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Resto Bar Chez Grand P",
    category: "Identité visuelle",
    image: `${CLD}/v1797844569/hero-restobar-1-ordinateur-1920x1080_eh73qe.webp`,
    discipline: 'branding',
    description: "Création de l’identité visuelle complète du Resto Bar Chez Grand P, du logo jusqu’aux supports du quotidien.",
    challenge: "Un restaurant-bar a besoin d’être reconnu au premier regard, dans la rue comme sur les réseaux. Chez Grand P voulait une image chaleureuse, forte et facile à décliner sur tous ses supports.",
    solution: "Un logo expressif qui évoque la cuisine et la convivialité, porté par un duo noir et orange énergique. L’identité a été pensée dès le départ pour vivre sur le textile, le packaging et la signalétique.",
    results: "Une marque cohérente sur chaque point de contact : tenues du personnel, tabliers, boîtes à emporter, kiosque et enseignes. Le client retrouve le même univers partout où il croise Chez Grand P.",
    client: "Resto Bar Chez Grand P",
    services: ["Logo", "Charte graphique", "Textile", "Packaging", "Signalétique"]
  },
  {
    id: 2,
    title: "Nafixa",
    category: "Identité visuelle et web design · 2025",
    image: `${CLD}/v1797851201/brand-identity-nafixa-2025_ywul79.jpg`,
    discipline: 'branding',
    description: "Identité visuelle et design de la vitrine en ligne de Nafixa, marque d’appareils de soins personnels.",
    challenge: "Nafixa propose des appareils de bien-être (pistolets de massage, tondeuses) sur un marché où la confiance se joue en quelques secondes. La marque devait paraître moderne, fiable et accessible.",
    solution: "Une identité claire et lumineuse, des visuels produits soignés et une page d’accueil qui met chaque appareil en valeur, avec un message simple : le bien-être au quotidien.",
    results: "Une présentation en ligne professionnelle qui met les produits au premier plan et donne à Nafixa une image à la hauteur de la qualité de ses appareils.",
    client: "Nafixa",
    date: "2025",
    services: ["Identité visuelle", "Web design", "Visuels produits"]
  },
  {
    id: 3,
    title: "La GAB",
    category: "Gadgets personnalisés · 2025",
    image: `${CLD}/v1797851209/gadgets-gab-2025_itw9os.jpg`,
    discipline: 'gadgets',
    description: "Conception d’une gamme de gadgets personnalisés pour La Générale des Assurances du Bénin.",
    challenge: "Un assureur doit rester présent dans l’esprit de ses clients et partenaires bien après le rendez-vous. La GAB voulait des objets utiles, qui portent sa marque avec fierté.",
    solution: "Une gamme complète aux couleurs de la marque, bleu et jaune : carnets, tapis de souris, parapluies, polos, gourdes, casquettes, clés USB et stylos, tous déclinés de façon cohérente.",
    results: "Des objets que l’on garde et que l’on utilise chaque jour, qui font voyager la marque GAB au bureau, dans la rue et lors des événements.",
    client: "La Générale des Assurances du Bénin",
    date: "2025",
    services: ["Objets promotionnels", "Objets publicitaires", "Textile", "Maquettes"]
  },
  {
    id: 4,
    title: "AGS",
    category: "Gadgets personnalisés · 2023",
    image: `${CLD}/v1797851207/gadgets-ags-2023-v2_qbec5a.jpg`,
    discipline: 'gadgets',
    description: "Gadgets et supports événementiels personnalisés pour Ashley Global & Services.",
    challenge: "AGS avait besoin d’une présence visible et cohérente, aussi bien sur le terrain lors de ses événements qu’au quotidien auprès de ses équipes et partenaires.",
    solution: "Une déclinaison de la marque sur des supports variés : drapeaux, kakémonos, tente événementielle, tabliers, casquettes, t-shirts, mugs, stylos et sacs, avec un motif graphique commun.",
    results: "Une marque reconnaissable d’un seul coup d’œil, du stand événementiel jusqu’aux objets du quotidien.",
    client: "Ashley Global & Services",
    date: "2023",
    services: ["Objets promotionnels", "Supports événementiels", "Textile", "Objets publicitaires"]
  }
];

/** Pre-filled message of every "Demander un devis" button (cahier accueil). */
const quoteLink = (service: string) =>
  whatsappLink(`Bonjour CRéiACOM, je souhaite un devis pour : ${service}.`);

const SERVICES: Service[] = [
  {
    id: 'video',
    name: 'Vidéo publicitaire',
    number: '01',
    description: 'Spots publicitaires et vidéos UGC pour vos réseaux sociaux, votre site et vos écrans.',
    tags: ['Spot publicitaire', 'Vidéo UGC', 'Vidéo de présentation'],
    images: [
      `${CLD}/v1797844570/hero-portrait-original-4k_dxqbrf.jpg`,
      `${CLD}/v1797927372/hero-groupe-ordinateur-1920x1080_kxbdik.webp`
    ],
    cta: { label: 'Voir les offres vidéo', href: '/video-ia/', external: false }
  },
  {
    id: 'branding',
    name: 'Identité visuelle et logo',
    number: '02',
    description: 'Nous créons des identités visuelles construites pour durer, qui reflètent ce que votre marque a de plus fort.',
    tags: ['Création de logo', 'Charte graphique', 'Visuels pour réseaux sociaux', 'Refonte de marque'],
    images: [
      `${CLD}/v1797844569/hero-restobar-2-ordinateur-1920x1080_lmp2hb.webp`,
      `${CLD}/v1797844569/hero-restobar-1-ordinateur-1920x1080_eh73qe.webp`
    ],
    cta: { label: 'Demander un devis', href: quoteLink('Identité visuelle et logo'), external: true }
  },
  {
    id: 'web',
    name: 'Sites web et applications',
    number: '03',
    description: 'Des sites web et des applications à l’image de votre marque, pensés d’abord pour vos clients sur téléphone.',
    tags: ['Site web', 'Application', 'Vidéo de présentation de votre site ou de votre application'],
    images: [
      `${CLD}/v1797851201/brand-identity-nafixa-2025_ywul79.jpg`,
      `${CLD}/v1797927372/hero-bureau-ordinateur-1920x1080_thob8w.webp`
    ],
    cta: { label: 'Demander un devis', href: quoteLink('Sites web et applications'), external: true }
  },
  {
    id: 'gadgets',
    name: 'Gadgets personnalisés',
    number: '04',
    description: 'Des objets à votre image que vos clients gardent et utilisent, même en petite quantité.',
    tags: [],
    images: [
      `${CLD}/v1797844569/hero-creiacom-ordinateur-1920x1080_jbj12c.webp`,
      `${CLD}/v1797851199/apercu-galerie_b9bg3g.jpg`
    ],
    cta: { label: 'Demander un devis', href: quoteLink('Gadgets personnalisés'), external: true }
  },
  {
    id: 'textile',
    name: 'Textile personnalisé',
    number: '05',
    description: 'Tenues et textiles aux couleurs de votre marque, pour votre équipe et vos événements.',
    tags: [],
    images: [
      `${CLD}/v1797850494/hero-textile-ordinateur-1920x1080_ug8p5u.webp`,
      `${CLD}/v1797931579/hero-textile-4panneaux-mobile-1080x1350_ujzb4g.webp`
    ],
    cta: { label: 'Demander un devis', href: quoteLink('Textile personnalisé'), external: true }
  }
];

// Testimonials from CRéiACOM's clients, in French. The cahier asks for texts
// validated by each client: a card is shown only once `validated` is true
// (and the whole section stays hidden while none is). Cards show the company
// name only, without first names (decision of CRéiACOM).
interface Testimonial {
  text: string;
  name: string;
  company: string;
  validated: boolean;
}

const TESTIMONIALS_DATA: Testimonial[] = [
  {
    company: "Resto Bar Chez Grand P",
    name: "",
    text: "Notre nouveau logo et nos tenues ont donné une vraie identité au bar. Nos clients nous reconnaissent tout de suite, même de loin.",
    validated: true
  },
  {
    company: "AGS (Ashley Global & Services)",
    name: "",
    text: "Les gadgets et les supports de nos événements étaient soignés jusque dans les moindres détails. Notre marque est visible partout où nous passons.",
    validated: true
  },
  {
    company: "Nafixa",
    name: "",
    text: "CRéiACOM a su présenter nos appareils de façon claire et professionnelle. Notre marque inspire enfin la confiance que méritent nos produits.",
    validated: true
  },
  {
    company: "Cédimex",
    name: "",
    text: "Notre spot publicitaire a été livré rapidement, avec un rendu professionnel. Le script nous a été soumis avant la création, ce qui nous a rassurés.",
    validated: true
  }
];

const FAQ_ITEMS: { question: string; answer: React.ReactNode }[] = [
  {
    question: "Combien coûte une vidéo publicitaire ?",
    answer: (
      <>
        Nos vidéos publicitaires commencent à 20 000 F pour 20 secondes. Le script est offert et vous le validez avant la création. Tous les prix sont sur notre{' '}
        <a href="/video-ia/" className="text-brand-accent underline underline-offset-2 hover:text-brand-primary">page vidéo publicitaire</a>.
      </>
    )
  },
  {
    question: "Créez-vous des sites web et des applications ?",
    answer: "Oui. Nous concevons des sites web et des applications à l’image de votre marque, avec un design pensé pour le téléphone. Chaque projet fait l’objet d’un devis gratuit sur WhatsApp."
  },
  {
    question: "Où êtes-vous situés ?",
    answer: "Notre studio est à Abomey-Calavi. Nous travaillons avec des entreprises de tout le Bénin, à distance sur WhatsApp."
  },
  {
    question: "Comment se passe une collaboration avec vous ?",
    answer: "Nous commençons par une phase de découverte pour comprendre vos besoins, suivie d’une proposition stratégique, du design itératif, et enfin de la livraison finale de vos actifs."
  },
  {
    question: "Combien de temps faut-il pour créer une identité visuelle complète ?",
    answer: "Généralement, une identité visuelle complète prend entre 2 et 4 semaines, selon la complexité du projet et la réactivité des échanges."
  },
  {
    question: "Est-ce que je peux commander un seul service ou dois-je prendre un pack complet ?",
    answer: "Absolument. Vous pouvez choisir un service spécifique comme la création de logo ou une offre complète d’identité visuelle selon vos besoins actuels."
  },
  {
    question: "Combien de modifications sont incluses dans une prestation ?",
    answer: "Nous incluons généralement 2 à 3 cycles de révisions majeures pour garantir que le résultat final correspond parfaitement à vos attentes."
  },
  {
    question: "Est-ce que vous travaillez avec des particuliers ou uniquement des entreprises ?",
    answer: "Nous travaillons principalement avec des entreprises (TPE, PME, start-up) et des créateurs, mais nous acceptons aussi des projets de particuliers selon le besoin."
  },
  {
    question: "Quels fichiers vais-je recevoir à la livraison ?",
    answer: "Vous recevrez tous les fichiers sources (AI, EPS), des versions haute résolution (PNG, JPG) et un guide d’utilisation de la marque."
  },
  {
    question: "Est-ce que vous pouvez personnaliser des gadgets en petite quantité ?",
    answer: "Oui, nous avons des solutions pour la personnalisation premium, même en petites séries, pour préserver l’aspect exclusif de votre marque."
  },
  {
    question: "Comment se passe le paiement ?",
    answer: "En deux étapes : 50 % d’acompte au lancement, et le solde à la livraison."
  }
];

// --- Sub-components ---

const SectionLabel = ({ text, light = false }: { text: string, light?: boolean }) => (
  <div className={`flex items-center gap-1.5 mb-6 ${light ? 'text-brand-primary' : 'text-brand-text-secondary'}`}>
    <span className="text-brand-accent font-mono font-bold">{'{'}</span>
    <span className="font-mono text-[12px] uppercase tracking-[0.15em] font-bold opacity-40">{text}</span>
    <span className="text-brand-accent font-mono font-bold">{'}'}</span>
  </div>
);

const TrustBadge = () => {
  const avatars = [
    "https://i.pravatar.cc/100?img=32",
    "https://i.pravatar.cc/100?img=44",
    "https://i.pravatar.cc/100?img=47"
  ];

  return (
    <div className="inline-flex items-center flex-nowrap bg-[#151515] hover:bg-[#1C1C1C] transition-colors gap-2.5 sm:gap-4 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-8 w-fit mx-0 cursor-default">
      <div className="flex -space-x-2.5 sm:-space-x-3 flex-shrink-0">
        {avatars.map((url, i) => (
          <div 
            key={i} 
            className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-[#151515] overflow-hidden"
          >
            <img src={url} alt={`avatar-${i}`} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
      <span className="font-sans text-[10.5px] sm:text-[13px] text-brand-white-warm/80 font-medium tracking-tight whitespace-nowrap">
        <span className="text-brand-accent">+100</span> entreprises nous font confiance
      </span>
    </div>
  );
};

// Menu of the cahier accueil. "Contact" is the WhatsApp button next to it.
const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Vidéo publicitaire', href: '/video-ia/' },
  { label: 'Services', href: '#services' },
  { label: 'Réalisations', href: '#realisations' },
  { label: 'FAQ', href: '#faq' },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  // Starts transparent, begins fading at ~7% of scroll (approx 70px) and completes sharply by 100px
  const navBg = useTransform(scrollY, [0, 70, 100], ["rgba(5, 5, 5, 0)", "rgba(5, 5, 5, 0)", "rgba(5, 5, 5, 0.95)"]);
  const navShadow = useTransform(scrollY, [0, 70, 100], ["none", "none", "0 4px 20px rgba(0, 0, 0, 0.2)"]);
  const navBlur = useTransform(scrollY, [0, 70, 100], ["blur(0px)", "blur(0px)", "blur(12px)"]);

  return (
    <motion.header 
      style={{ 
        backgroundColor: navBg, 
        boxShadow: navShadow,
        backdropFilter: navBlur,
        WebkitBackdropFilter: navBlur
      }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-24 flex items-center border-b border-white/0 max-lg:!bg-brand-primary max-lg:!backdrop-blur-none"
    >
      <div className="container-custom w-full flex items-center justify-between">
        <div className="w-[180px]">
          <a href="#accueil" className="font-display font-bold text-[18px] tracking-[0.08em] text-brand-white-warm">
            CR{'{'}<span className="text-brand-accent lowercase">éi</span>{'}'}ACOM
          </a>
        </div>

        <nav className="hidden lg:flex flex-1 justify-center items-center gap-12">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`${link.href === '/video-ia/' ? 'text-brand-accent hover:text-brand-white-warm' : 'text-brand-white-warm hover:text-brand-accent'} transition-colors font-sans text-sm`}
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
            <div className="flex flex-col gap-8 text-center">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`text-display-md ${link.href === '/video-ia/' ? 'text-brand-accent' : 'text-brand-white-warm'}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <BrandButton label="Contact" variant="accent" className="mt-8 mx-auto" href={PROJECT_LINK} external icon={MessageCircle} onClick={() => setIsMenuOpen(false)} />
            </div>
            <button 
              className="absolute top-8 right-6 text-brand-white-warm"
              onClick={() => setIsMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

const Hero = () => {
  return (
    <section id="accueil" className="relative h-screen bg-black">
      <HeroSlider />
    </section>
  );
};


const ScrollingStatsBand = () => {
  const stats = [
    "100+ entreprises nous font confiance",
    "6+ années d’expérience",
    "+200 clients satisfaits",
    "+500 projets réalisés"
  ];

  return (
    <div className="w-full bg-[#F7F7F7] border-y border-[#E8E8E8] h-[52px] flex items-center relative overflow-hidden z-30 shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
      {/* Edge Fading Overlays - Aligned with Container */}
      <div className="absolute left-0 top-0 bottom-0 w-[calc(max(2rem,(100vw-1280px)/2+2rem))] bg-gradient-to-r from-[#F7F7F7] via-[#F7F7F7]/50 to-transparent z-10 pointer-events-none opacity-60" />
      <div className="absolute right-0 top-0 bottom-0 w-[calc(max(2rem,(100vw-1280px)/2+2rem))] bg-gradient-to-l from-[#F7F7F7] via-[#F7F7F7]/50 to-transparent z-10 pointer-events-none opacity-60" />

      <motion.div 
        className="flex whitespace-nowrap items-center"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      >
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-2">
            {stats.map((stat, idx) => (
              <div 
                key={idx} 
                className="flex items-center bg-white border border-[#EDEDED] rounded-full px-4 py-1.5 shrink-0"
              >
                <Plus className="w-2.5 h-2.5 text-brand-text-dark mr-2 stroke-[3]" />
                <span className="font-sans text-[12.5px] font-normal tracking-[0.03em] text-[#444444] whitespace-nowrap">
                  {stat}
                </span>
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const ProjectModal = ({ project, isOpen, onClose }: { project: Project | null, isOpen: boolean, onClose: () => void }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-brand-primary/95 backdrop-blur-xl overflow-y-auto"
          onClick={onClose}
        >
          {/* Close Button - Viewport Fixed */}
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
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-6xl bg-white rounded-[32px] overflow-hidden shadow-2xl my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col">
                {/* MODAL HERO SECTION */}
                <div className="relative w-full min-h-[50vh] md:min-h-[60vh] bg-[#F7F7F7] overflow-hidden flex items-end">
                  <img 
                    src={project.image}
                    srcSet={cldSrcSet(project.image)}
                    sizes="(min-width: 1152px) 1152px, 100vw"
                    alt={projectAlt(project)}
                    className="absolute inset-0 w-full h-full object-cover" 
                    referrerPolicy="no-referrer" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-brand-primary/20 to-transparent" />
                  
                  <div className="relative w-full p-8 md:p-16 lg:p-20">
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="max-w-4xl"
                    >
                      <span className="font-mono text-[10px] text-brand-accent uppercase tracking-[0.2em] font-bold mb-4 block">
                        {project.category}
                      </span>
                      <h2 className="text-display-sm md:text-display-md text-white leading-[1.1] font-bold">
                        {project.title}
                      </h2>
                    </motion.div>
                  </div>
                </div>

                <div className="bg-white">
                  {/* PROJECT DETAILS SECTION */}
                  <div className="p-8 md:p-16 lg:p-20">
                    <div className="max-w-5xl mx-auto">
                      {/* Overview Grid */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
                        <div className="lg:col-span-12">
                          <h3 className="font-mono text-[10px] text-brand-primary/40 uppercase font-bold tracking-widest mb-6">Introduction</h3>
                          <p className="text-brand-primary font-sans font-light text-2xl md:text-3xl leading-[1.3] tracking-tight">
                            {project.description || "Une exploration créative repoussant les limites du design conventionnel pour créer une expérience mémorable et distinctive."}
                          </p>
                        </div>
                      </div>

                      {/* Info Bar */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24 p-8 md:p-12 bg-[#F9F9F9] rounded-2xl">
                        <div>
                          <h4 className="font-mono text-[10px] text-brand-primary/40 uppercase font-bold tracking-widest mb-2">Client</h4>
                          <p className="font-sans font-medium text-brand-primary">{project.client || "Confidentiel"}</p>
                        </div>
                        <div>
                          <h4 className="font-mono text-[10px] text-brand-primary/40 uppercase font-bold tracking-widest mb-2">Date</h4>
                          <p className="font-sans font-medium text-brand-primary">{project.date || "—"}</p>
                        </div>
                        <div className="col-span-2">
                          <h4 className="font-mono text-[10px] text-brand-primary/40 uppercase font-bold tracking-widest mb-4">Services fournis</h4>
                          <div className="flex flex-wrap gap-2">
                             {(project.services || [project.discipline]).map((service, i) => (
                               <span key={i} className="px-3 py-1 rounded-full bg-white border border-brand-primary/5 text-brand-primary/60 text-[10px] font-sans uppercase">
                                 {service}
                               </span>
                             ))}
                          </div>
                        </div>
                      </div>

                      {/* CASE STUDY CONTENT */}
                      <div className="space-y-32 mb-32">
                        {project.challenge && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                            <div className="space-y-6 order-2 md:order-1">
                              <h3 className="text-xl md:text-2xl font-bold text-brand-primary flex items-center gap-3">
                                <span className="w-8 h-8 rounded-full bg-brand-accent/10 text-brand-accent flex items-center justify-center text-xs">01</span>
                                Le défi
                              </h3>
                              <p className="text-brand-primary/70 leading-relaxed font-light text-lg">{project.challenge}</p>
                            </div>
                            <motion.div 
                              initial={{ opacity: 0, x: 20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              className="rounded-2xl overflow-hidden aspect-video bg-[#F7F7F7] shadow-sm order-1 md:order-2"
                            >
                              <img 
                                src={project.gallery?.[0] || project.image} 
                                srcSet={cldSrcSet(project.gallery?.[0] || project.image)}
                                sizes="(min-width: 768px) 45vw, 100vw"
                                alt={`Le défi — ${project.title}`} 
                                className="w-full h-full object-cover" 
                                referrerPolicy="no-referrer" 
                              />
                            </motion.div>
                          </div>
                        )}
                        
                        {project.solution && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                            <motion.div 
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              className="rounded-2xl overflow-hidden aspect-video md:aspect-[4/5] bg-[#F7F7F7] shadow-sm"
                            >
                              <img 
                                src={project.gallery?.[1] || project.image} 
                                srcSet={cldSrcSet(project.gallery?.[1] || project.image)}
                                sizes="(min-width: 768px) 45vw, 100vw"
                                alt={`La solution — ${project.title}`} 
                                className="w-full h-full object-cover" 
                                referrerPolicy="no-referrer" 
                              />
                            </motion.div>
                            <div className="space-y-6">
                              <h3 className="text-xl md:text-2xl font-bold text-brand-primary flex items-center gap-3">
                                <span className="w-8 h-8 rounded-full bg-brand-accent/10 text-brand-accent flex items-center justify-center text-xs">02</span>
                                La solution
                              </h3>
                              <p className="text-brand-primary/70 leading-relaxed font-light text-lg">{project.solution}</p>
                            </div>
                          </div>
                        )}

                        {project.results && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                            <div className="space-y-6 order-2 md:order-1">
                              <h3 className="text-xl md:text-2xl font-bold text-brand-primary flex items-center gap-3">
                                <span className="w-8 h-8 rounded-full bg-brand-accent/10 text-brand-accent flex items-center justify-center text-xs">03</span>
                                L’impact
                              </h3>
                              <p className="text-brand-primary/70 leading-relaxed font-light text-lg">{project.results}</p>
                            </div>
                            <motion.div 
                              initial={{ opacity: 0, scale: 0.95 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              className="rounded-2xl overflow-hidden aspect-video bg-[#F7F7F7] shadow-sm order-1 md:order-2"
                            >
                              <img 
                                src={project.gallery?.[2] || project.image} 
                                srcSet={cldSrcSet(project.gallery?.[2] || project.image)}
                                sizes="(min-width: 768px) 45vw, 100vw"
                                alt={`L’impact — ${project.title}`} 
                                className="w-full h-full object-cover" 
                                referrerPolicy="no-referrer" 
                              />
                            </motion.div>
                          </div>
                        )}
                      </div>

                      {/* MOSAIC GALLERY SECTION */}
                      {project.gallery && project.gallery.length > 0 && (
                        <div className="mb-32">
                          <div className="flex items-center justify-between mb-12">
                            <h3 className="font-mono text-[10px] text-brand-primary/40 uppercase font-bold tracking-widest">Exploration visuelle</h3>
                            <div className="h-px flex-1 bg-brand-primary/5 ml-8"></div>
                          </div>
                          
                          <div className="grid grid-cols-2 lg:grid-cols-4 grid-flow-dense gap-4 md:gap-6">
                            {project.gallery.map((img, idx) => {
                              // Mosaic logic: mix of square, wide, tall and large tiles
                              const isLarge = idx === 0 || idx === 6;
                              const isWide = idx === 2 || idx === 7;
                              const isTall = idx === 1 || idx === 4;
                              
                              return (
                                <motion.div 
                                  key={idx} 
                                  initial={{ opacity: 0, y: 30 }}
                                  whileInView={{ opacity: 1, y: 0 }}
                                  viewport={{ once: true }}
                                  transition={{ delay: idx * 0.05 }}
                                  className={`relative group overflow-hidden rounded-2xl bg-[#F7F7F7] shadow-sm border border-brand-primary/5
                                    ${isLarge ? "col-span-2 row-span-2 aspect-square lg:aspect-auto" : "aspect-square"} 
                                    ${isWide && !isLarge ? "col-span-2 aspect-[2/1]" : ""}
                                    ${isTall && !isLarge ? "row-span-2 aspect-[1/2] lg:aspect-auto" : ""}
                                  `}
                                >
                                  <img 
                                    src={img} 
                                    srcSet={cldSrcSet(img)}
                                    sizes="(min-width: 1024px) 25vw, 50vw"
                                    alt={`${project.title}, visuel ${idx + 1}`} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                    referrerPolicy="no-referrer" 
                                  />
                                  <div className="absolute inset-0 bg-brand-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </motion.div>
                              )
                            })}
                          </div>
                        </div>
                      )}

                      {/* FOOTER CTA SECTION */}
                      <div className="pt-24 border-t border-brand-primary/5 flex flex-col items-center text-center">
                          <span className="font-mono text-[10px] text-brand-accent uppercase font-bold tracking-[0.3em] mb-6 block">Et maintenant ?</span>
                          <h3 className="text-display-sm text-brand-primary mb-10 font-bold leading-tight">Vous avez un projet <br/>similaire en tête ?</h3>
                          <BrandButton 
                            label="Démarrer une collaboration" 
                            variant="accent" 
                            href="#temoignages"
                            onClick={onClose}
                            className="px-12 h-16 text-lg"
                          />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Portfolio = ({ onProjectSelect }: { onProjectSelect: (project: Project) => void }) => {
  return (
    <section id="realisations" className="section-padding-fluid bg-white scroll-mt-24">
      <div className="container-fluid">
        <div className="flex items-end justify-between mb-8 gap-8">
          <div>
            <h2 className="text-display-sm lg:text-display-sm leading-[1.1] text-brand-primary max-w-2xl">Nos réalisations pour des marques béninoises<span className="text-brand-accent">.</span></h2>
          </div>
          <motion.a 
            href="/video-ia/"
            className="hidden md:flex items-center gap-4 group cursor-pointer whitespace-nowrap"
            whileHover={{ x: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <span className="font-sans font-semibold uppercase tracking-[0.08em] text-[10px] sm:text-[12px] text-brand-primary">
              Voir nos vidéos publicitaires
            </span>
            <div className="w-9 h-9 rounded-full bg-white border border-[#E8E8E8] flex items-center justify-center shadow-sm transition-all duration-300 group-hover:bg-brand-accent group-hover:border-brand-accent text-brand-primary group-hover:text-brand-white-warm">
              <ArrowRight className="w-4 h-4 text-current" />
            </div>
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {PROJECTS.map((project, i) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group cursor-pointer"
              onClick={() => onProjectSelect(project)}
            >
              <div className="relative aspect-[4/3] rounded-[14px] overflow-hidden bg-white border border-[#E8E8E8] mb-6 shadow-sm">
                <img 
                  src={project.image}
                  srcSet={cldSrcSet(project.image)}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  alt={projectAlt(project)}
                  loading="lazy"
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-brand-accent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 text-brand-white-warm shadow-lg">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-heading-md text-brand-primary mb-1">{project.title}</h3>
                  <p className="font-mono text-[10px] text-brand-primary/60 uppercase tracking-widest">{project.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile View All Projects Button */}
        <div className="flex md:hidden justify-center mt-12">
          <motion.a 
            href="/video-ia/"
            className="flex items-center gap-4 group cursor-pointer whitespace-nowrap"
            whileHover={{ x: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <span className="font-sans font-semibold uppercase tracking-[0.08em] text-[10px] sm:text-[12px] text-brand-primary">
              Voir nos vidéos publicitaires
            </span>
            <div className="w-9 h-9 rounded-full bg-white border border-[#E8E8E8] flex items-center justify-center shadow-sm transition-all duration-300 group-hover:bg-brand-accent group-hover:border-brand-accent text-brand-primary group-hover:text-brand-white-warm">
              <ArrowRight className="w-4 h-4 text-current" />
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
};

const WhyDesignMatters = () => {
  const problems = [
    "Vos clients doutent de votre sérieux avant même de vous écrire.",
    "Vos publications passent inaperçues dans leur fil d’actualité.",
    "Ils comparent vos prix et négocient à la baisse.",
    "Un concurrent mieux présenté remporte le client."
  ];

  const solutions = [
    "Votre crédibilité s’installe dès le premier regard.",
    "Vos publications arrêtent le défilement et donnent envie de vous écrire.",
    "Vous défendez vos prix plus facilement.",
    "Vos clients se souviennent de vous et vous recommandent."
  ];

  return (
    <section id="pourquoi" className="section-padding-fluid bg-[#F7F7F7]">
      <div className="container-fluid">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div className="max-w-xl">
            <h2 className="text-display-sm lg:text-display-sm text-brand-primary leading-[1.1]">Pourquoi un design professionnel fait vendre<span className="text-brand-accent">.</span></h2>
          </div>
          <div className="max-w-sm md:text-right">
            <p className="text-brand-primary/60 font-sans font-light text-[16px] leading-relaxed">
              Ce que vos clients voient de vous décide s’ils vous font confiance, avant même le premier échange.
            </p>
          </div>
        </div>

        <div className="md:border md:border-dashed md:border-brand-primary/10 md:rounded-[48px] md:bg-white md:shadow-sm p-0 md:p-12 lg:p-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 items-start">

            {/* Left Column - Problems */}
            <div className="flex flex-col">
              <h3 className="font-sans font-normal text-brand-primary/50 text-[18px] text-center mb-8">Avec un visuel amateur</h3>
              <div className="border border-dashed border-brand-primary/10 rounded-[32px] p-6 md:p-8 bg-transparent flex-grow">
                <ul className="space-y-8">
                  {problems.map((item, i) => (
                    <li key={i} className="flex items-start gap-5">
                      <div className="shrink-0 w-6 h-6 rounded-full bg-[#FF5C1A]/10 flex items-center justify-center text-[#FF5C1A] mt-0.5">
                        <X className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <p className="text-brand-primary font-sans font-light leading-relaxed text-[15px]">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column - Solutions */}
            <div className="flex flex-col">
              <h3 className="font-sans font-bold text-brand-accent text-[18px] text-center mb-8">Avec un visuel professionnel</h3>
              <div className="p-6 md:p-10 lg:p-12 bg-brand-primary rounded-[32px] shadow-2xl flex-grow">
                <ul className="space-y-8">
                  {solutions.map((item, i) => (
                    <li key={i} className="flex items-start gap-5">
                      <div className="shrink-0 w-6 h-6 rounded-full bg-brand-accent flex items-center justify-center text-brand-white-warm shadow-[0_2px_10px_rgba(255,92,26,0.3)]">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                      <p className="text-brand-white-warm font-sans font-medium leading-relaxed text-[15px]">{item}</p>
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

const Process = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "Vous nous écrivez.",
      desc: "Partagez votre projet, vos objectifs et l’univers de votre marque sur WhatsApp. Nous définissons ensemble la bonne direction."
    },
    {
      title: "Nous créons, vous validez.",
      desc: "Nous préparons les propositions et vous les soumettons. Vous donnez votre avis, nous ajustons."
    },
    {
      title: "Vous recevez vos fichiers.",
      desc: "Vos fichiers finaux sont livrés dans les formats dont vous avez besoin, prêts à être utilisés partout."
    }
  ];

  return (
    <section id="processus" className="section-padding-fluid bg-brand-primary overflow-hidden">
      <div className="container-fluid">
        <div className="border border-dashed border-brand-white-warm/20 rounded-[48px] overflow-hidden">
          <div className="grid grid-cols-12 items-stretch">

            {/* Left Column — Static Header */}
            <div className="col-span-12 md:col-span-4 pt-8 pb-4 pl-12 pr-4 md:pt-12 md:pl-[4.5rem] md:pr-8 md:pb-4 lg:p-12 flex flex-col items-start text-left lg:border-r border-dashed border-brand-white-warm/20">
              <h2 className="text-display-sm lg:text-display-sm font-bold text-brand-white-warm leading-[1.1] mb-6 md:mb-8 w-full max-w-xl lg:max-w-none">
                Comment se passe un projet avec CRéiACOM ?
              </h2>

              <div className="hidden lg:flex w-full justify-center mt-12">
                <BrandButton
                  label="Discuter de mon projet"
                  variant="accent"
                  size="lg"
                  href={PROJECT_LINK}
                  external
                  icon={MessageCircle}
                  className="w-full justify-center lg:text-[10px] xl:text-[11px] lg:px-4 lg:py-2.5 xl:px-5 xl:py-3 lg:gap-3 xl:gap-4"
                  iconClassName="lg:w-7 lg:h-7 xl:w-8 xl:h-8"
                  iconInnerClassName="lg:w-3.5 lg:h-3.5 xl:w-4 xl:h-4"
                />
              </div>
            </div>

            {/* Right Column — Steps List */}
            <div className="col-span-12 md:col-span-8 py-8 px-4 md:py-12 md:px-8 lg:p-12 flex flex-col justify-center items-center space-y-4">
              {steps.map((step, i) => {
                const isActive = activeStep === i;
                return (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    onMouseEnter={() => setActiveStep(i)}
                    onClick={() => setActiveStep(i)}
                    className="relative group w-full max-w-xl cursor-default"
                  >
                    {/* Step Card Container */}
                    <motion.div
                      layout
                      initial={false}
                      animate={{
                        backgroundColor: isActive ? "rgba(255, 255, 255, 1)" : "rgba(255, 255, 255, 0)",
                        borderColor: isActive ? "rgba(245, 240, 232, 0.1)" : "rgba(245, 240, 232, 0.12)",
                        boxShadow: isActive ? "0 25px 50px -12px rgba(0, 0, 0, 0.3)" : "0 0px 0px rgba(0,0,0,0)",
                      }}
                      transition={{
                        duration: 0.3,
                        ease: "easeOut"
                      }}
                      className={`
                        relative flex items-center min-h-[120px] rounded-[32px] ml-8 md:ml-10 border pl-10 md:pl-12 pr-5 md:pr-7 py-5 transition-colors duration-300
                        ${isActive ? 'text-brand-primary' : 'text-brand-white-warm/70'}
                      `}
                    >

                      {/* Step number: always visible, orange on the active step */}
                      <span
                        className={`absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center z-20 border-[6px] border-brand-primary text-sm md:text-base font-display font-bold transition-colors duration-300 ${
                          isActive ? 'bg-brand-accent text-white shadow-xl' : 'bg-brand-surface text-brand-white-warm'
                        }`}
                      >
                        {i + 1}
                      </span>

                      {/* Step title and text */}
                      <div>
                        <h3 className="font-display font-bold text-[18px] md:text-[21px] leading-tight mb-1">{step.title}</h3>
                        <p className={`font-sans leading-relaxed text-[16px] md:text-[17px] ${isActive ? 'font-medium' : 'font-light'}`}>
                          {step.desc}
                        </p>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}

              {/* Mobile/Tablet Button — Appears after the steps */}
              <div className="lg:hidden w-full max-w-xl mt-8 mb-4 px-4 md:px-8 flex justify-center">
                {/* Small mobile version */}
                <div className="sm:hidden w-full">
                  <BrandButton
                    label="Discuter de mon projet"
                    variant="accent"
                    size="sm"
                    fullWidth={true}
                    href={PROJECT_LINK}
                    external
                    icon={MessageCircle}
                  />
                </div>

                {/* Tablet / Large Mobile version */}
                <div className="hidden sm:inline-block">
                  <BrandButton
                    label="Discuter de mon projet"
                    variant="accent"
                    size="md"
                    className="sm:w-auto sm:inline-flex"
                    href={PROJECT_LINK}
                    external
                    icon={MessageCircle}
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

const MesSolutions = () => {
  const [activeService, setActiveService] = useState(SERVICES[0]);

  return (
    <section id="services" className="section-padding-fluid bg-white overflow-hidden">
      <div className="container-fluid">
        {/* Header Area */}
        <div className="flex flex-col md:flex-row md:items-end justify-between items-start mb-16 gap-12">
          <div className="flex flex-col items-start">
            <h2 className="text-display-sm lg:text-display-sm text-brand-primary leading-[1.1] max-w-2xl">
              Nos services de design et de communication visuelle<span className="text-brand-accent">.</span>
            </h2>
          </div>
          <div className="max-w-[440px] md:text-right">
            <p className="text-brand-primary/50 text-[16px] font-sans leading-relaxed">
              Une seule équipe pour l’image de votre marque : du logo au site web, en passant par la vidéo.
            </p>
            <a
              href="/video-ia/"
              className="inline-flex items-center gap-2 mt-4 font-sans font-semibold text-[15px] text-brand-accent hover:text-brand-primary transition-colors"
            >
              Découvrir nos vidéos publicitaires <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-10 lg:gap-24 items-stretch h-full">
          {/* Left Column - Service List */}
          <div className="flex flex-col">
            <div className="space-y-12">
              {SERVICES.map((service) => {
                const isActive = activeService.id === service.id;
                return (
                  <button
                    key={service.id}
                    onClick={() => setActiveService(service)}
                    className="group flex items-center gap-6 w-full text-left transition-all duration-500"
                  >
                    <motion.div
                      animate={{ 
                        color: isActive ? '#FF5C1A' : 'rgba(28, 28, 28, 0.2)',
                        scale: isActive ? 1.1 : 1
                      }}
                      className=""
                    >
                      <ArrowRight className="w-5 h-5 transition-colors duration-500" />
                    </motion.div>
                    
                    <div className="relative">
                      <div className="flex items-center">
                        <h3 className={`
                          text-heading-lg font-display font-bold leading-[1.05] transition-all duration-500
                          ${isActive ? 'text-brand-primary opacity-100' : 'text-brand-primary opacity-20 group-hover:opacity-40'}
                        `}>
                          {service.name}
                        </h3>
                      </div>
                      
                      {isActive && (
                        <motion.div 
                          layoutId="activeUnderline"
                          className="absolute -bottom-1 left-0 h-[3px] bg-brand-accent rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: '100%' }}
                          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column - Dynamic Content */}
          <div className="flex flex-col relative h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="space-y-6 h-full flex flex-col"
              >
                {/* Zone 1 - Images */}
                <div className="grid grid-cols-2 gap-1 overflow-hidden rounded-[32px]">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img 
                      src={activeService.images[0]}
                      srcSet={cldSrcSet(activeService.images[0])}
                      sizes="(min-width: 768px) 30vw, 50vw"
                      alt={`${activeService.name} — réalisation CRéiACOM`}
                      loading="lazy"
                      className="w-full h-full object-cover grayscale-[0.5] hover:grayscale-0 transition-all duration-700" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="aspect-[4/5] overflow-hidden">
                    <img 
                      src={activeService.images[1]}
                      srcSet={cldSrcSet(activeService.images[1])}
                      sizes="(min-width: 768px) 30vw, 50vw"
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover grayscale-[0.5] hover:grayscale-0 transition-all duration-700" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                {/* Zone 2 - Description */}
                <div>
                  <p className="text-brand-primary/60 text-[14px] font-sans font-light leading-relaxed max-w-lg">
                    {activeService.description}
                  </p>
                </div>

                {/* Zone 3 - Tags & Link */}
                {activeService.tags.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-2">
                  {activeService.tags.map((tag, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1 md:px-4 md:py-1.5 lg:px-5 lg:py-2 rounded-full border border-brand-primary/10 text-brand-primary/50 text-[10px] md:text-[11px] lg:text-xs font-sans font-medium hover:border-brand-accent hover:text-brand-accent transition-colors cursor-default"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                )}

                {/* Zone 4 - Button of the cahier */}
                <div className="pt-2">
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

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding-fluid bg-white">
      <div className="container-fluid">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-start">
          
          {/* Left Column — Info */}
          <div className="flex flex-col lg:sticky lg:top-32 lg:col-span-5">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
              <span className="font-mono text-[10px] uppercase font-bold text-brand-primary/40 tracking-[0.2em]">FAQ</span>
            </div>
            
            <h2 className="text-display-sm lg:text-display-sm text-brand-primary leading-[1.1] mb-6">
              Vos questions sur nos services de design<span className="text-brand-accent">.</span>
            </h2>
            
            <p className="text-brand-primary/50 text-[16px] leading-relaxed max-w-sm mb-8">
              Des réponses claires et directes pour vous aider à démarrer votre projet en toute confiance.
            </p>

            {/* Replaces the "Réserver un appel" block (cahier) */}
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

          {/* Right Column — Accordion */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            {FAQ_ITEMS.map((item, index) => (
              <FAQItem 
                key={index}
                item={item} 
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(prev => prev === index ? null : index)}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => {
  return (
    <figure
      className="bg-white border-2 border-dashed border-gray-100 rounded-[24px] p-5 flex gap-5 items-start hover:border-brand-accent/30 transition-all duration-300"
    >
      <div className="shrink-0">
        {/* No stock photo: the client's initial (cahier) */}
        <div aria-hidden="true" className="w-14 h-14 rounded-full bg-brand-primary text-brand-accent flex items-center justify-center font-display font-bold text-[20px] uppercase border-2 border-white shadow-sm">
          {testimonial.company.charAt(0)}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <blockquote className="text-brand-primary font-sans font-bold text-[17px] leading-[1.3] tracking-tight">
          {testimonial.text}
        </blockquote>
        <figcaption className="text-gray-500 font-sans font-medium text-[14px]">
          {[testimonial.name, testimonial.company].filter(Boolean).join(' · ')}
        </figcaption>
      </div>
    </figure>
  );
};

const Testimonials = () => {
  const testimonials = TESTIMONIALS_DATA.filter((t) => t.validated);
  // Hidden until at least one testimonial is validated by its client (cahier).
  if (testimonials.length === 0) return null;

  return (
    <section id="temoignages" className="section-padding-fluid bg-white relative overflow-hidden">
      <div className="container-fluid relative z-10">
        <h2 className="text-display-sm text-brand-primary mb-12">Ce que nos clients disent de nous<span className="text-brand-accent">.</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <TestimonialCard testimonial={t} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/** Orange volumetric halo defined in index.css (same as the Vidéo Pro IA page). */
const Halo = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-70" aria-hidden>
    <div className="halo-core" />
    <div className="halo-ray halo-ray-1" />
    <div className="halo-ray halo-ray-2" />
    <div className="halo-ray halo-ray-3" />
    <div className="halo-grain" />
  </div>
);

// Demo video of the featured offer (same as the hero of the sales page),
// compressed for the web; the poster is the frame at 2 seconds.
const DEMO_SOURCE = 'https://res.cloudinary.com/dh9lweo5j/video/upload/v1797974151/CReiACOM_GoogleAds_Video3_16x9_v2_Plus229_ffh1p5.mp4';
const DEMO_VIDEO = cldVideo(DEMO_SOURCE);
const DEMO_POSTER = cldPoster(DEMO_SOURCE, 2);

const FeaturedOffer = () => {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="offre-phare" className="relative section-padding-fluid bg-brand-primary overflow-hidden">
      <Halo />
      <div className="container-fluid relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="block font-mono text-[12px] uppercase tracking-[0.15em] font-bold text-brand-white-warm/50 mb-6">
              Notre offre phare
            </span>
            <h2 className="text-display-sm text-brand-white-warm leading-[1.1] mb-6">
              Votre vidéo publicitaire prête en 48 h, sans tournage<span className="text-brand-accent">.</span>
            </h2>
            <p className="text-brand-white-warm/70 font-sans font-light text-[16px] md:text-[18px] leading-relaxed mb-8 max-w-xl">
              Envoyez vos photos et votre logo sur WhatsApp. Nous écrivons le script, vous le validez, puis nous créons une vidéo prête pour vos statuts WhatsApp, Facebook et TikTok.
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-3 mb-10">
              {['Dès 20 000 F', 'Prête dès 48 h', 'Script validé par vous'].map((m) => (
                <li key={m} className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-brand-white-warm/70">
                  <Check className="w-3.5 h-3.5 text-brand-accent stroke-[3]" />
                  {m}
                </li>
              ))}
            </ul>
            <BrandButton label="Découvrir la vidéo publicitaire" variant="accent" size="lg" href="/video-ia/" />
          </div>

          {/* Demo video: plays on click, with sound */}
          <div className="relative aspect-video rounded-[32px] overflow-hidden border border-brand-white-warm/10 shadow-2xl bg-black">
            {playing ? (
              <video src={DEMO_VIDEO} poster={DEMO_POSTER} controls autoPlay playsInline className="w-full h-full object-contain" />
            ) : (
              <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 w-full h-full" aria-label="Lire la vidéo publicitaire CRéiACOM">
                <img
                  src={DEMO_POSTER}
                  srcSet={cldSrcSet(DEMO_POSTER)}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  alt="Vidéo publicitaire CRéiACOM : sites web et applications"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-brand-primary/70 via-transparent to-transparent" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-20 h-20 rounded-full bg-brand-white-warm text-brand-primary flex items-center justify-center transition-all duration-500 group-hover:bg-brand-accent group-hover:text-brand-white-warm">
                    <Play className="w-7 h-7 fill-current ml-1" />
                  </span>
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => (
  <section id="a-propos" className="section-padding-fluid bg-[#F7F7F7]">
    <div className="container-fluid">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <span className="block font-mono text-[12px] uppercase tracking-[0.15em] font-bold text-brand-primary/40 mb-6">
            Qui sommes-nous
          </span>
          <h2 className="text-display-sm text-brand-primary leading-[1.1]">
            Un studio de design à Abomey-Calavi<span className="text-brand-accent">.</span>
          </h2>
        </div>
        <p className="lg:col-span-7 text-brand-primary/70 font-sans font-light text-[18px] md:text-[20px] leading-relaxed">
          CRéiACOM est un studio de design basé à Abomey-Calavi. Depuis plus de 6 ans, nous créons l’identité visuelle, les sites web, les applications et les vidéos de commerces, d’écoles et d’entreprises au Bénin. Notre conviction : une marque n’a pas besoin d’un gros budget pour paraître professionnelle, elle a besoin d’un design juste. Tout se passe sur WhatsApp, où que vous soyez dans le pays.
        </p>
      </div>
    </div>
  </section>
);

const FinalCTA = () => (
  <section className="relative bg-brand-primary overflow-hidden py-24 lg:py-32">
    <Halo />
    <div className="container-custom relative z-10 flex flex-col items-center text-center">
      <h2 className="text-display-lg text-brand-white-warm max-w-4xl mb-6 w-full">
        <span className="text-brand-accent">{'{'}</span> Parlons de votre marque <span className="text-brand-accent">{'}'}</span>
      </h2>
      <p className="text-brand-white-warm/70 font-sans font-light text-[16px] md:text-[18px] leading-relaxed max-w-xl mb-10">
        Dites-nous ce que vous voulez faire passer. Nous vous répondons sur WhatsApp avec une première idée.
      </p>
      <BrandButton label="Discuter de mon projet" variant="accent" size="lg" href={PROJECT_LINK} external icon={MessageCircle} />
    </div>
  </section>
);

const HOME_STATS = [
  { value: '6+', label: "années d’expérience en design" },
  { value: '48 h', label: 'pour une vidéo publicitaire' },
  { value: '100 %', label: 'des scripts vidéo validés par le client avant la création' },
];

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="selection:bg-brand-accent selection:text-brand-white-warm font-sans bg-brand-primary">
      <AnimatePresence>
        {isLoading && <Loader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>
      <Navbar />
      <Hero />
      <CompanyWorkBand stats={HOME_STATS} />
      <ScrollingStatsBand />
      <FeaturedOffer />
      <MesSolutions />
      <Portfolio onProjectSelect={(p) => setSelectedProject(p)} />
      <WhyDesignMatters />
      <Process />
      <Testimonials />
      <About />
      <FAQ />
      <FinalCTA />
      <Footer />
      
      <ProjectModal 
        project={selectedProject} 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </div>
  );
}
