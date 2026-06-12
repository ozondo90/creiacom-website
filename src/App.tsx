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
  Youtube
} from 'lucide-react';
import { HeroSlider } from './components/HeroSlider';
import { Loader } from './components/Loader';

// --- Types ---

interface Service {
  id: string;
  name: string;
  number: string;
  description: string;
  tags: string[];
  images: [string, string];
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

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Nova Brand Identity",
    category: "Branding • 2024",
    image: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/78877756-9e45-410e-b630-78c3dfb8e94c_1600w.jpg",
    discipline: 'branding',
    description: "Une refonte complète de l'identité visuelle pour Nova, une startup tech axée sur l'intelligence artificielle.",
    challenge: "Nova s'est retrouvée avec une image de marque fragmentée qui ne reflétait plus son avancée technologique. Ils avaient besoin d'une identité capable de s'adapter à une croissance rapide tout en restant humaine et accessible.",
    solution: "Nous avons développé un système visuel basé sur la 'clarté dynamique'. Un logo minimaliste couplé à une palette de couleurs vibrantes et une typographie sur mesure qui exprime à la fois la précision technique et l'ouverture d'esprit.",
    results: "Un déploiement réussi sur tous les points de contact, une augmentation de 40% de la reconnaissance de marque dans le secteur tech et une cohérence visuelle totale pour leurs équipes internes.",
    client: "Nova AI Systems",
    date: "Janvier 2024",
    services: ["Logo Design", "Brand Guidelines", "Social Media Kit", "Stationery", "Motion Design"],
    gallery: [
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/a6ea5042-fd78-4888-b5e1-47f268a0569b_800w.jpg",
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/7dbd394a-8f35-4340-9749-36a461b4da91_1600w.jpg",
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5c378e91-7649-4364-bbd7-133513a07804_1600w.jpg",
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/0b9d99d1-3705-4b36-932d-25442ce5d666_1600w.jpg",
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/58880c55-fe51-460d-bc01-e2338d3886cd_1600w.jpg"
    ]
  },
  {
    id: 2,
    title: "Custom Tech Gears",
    category: "Gadget Personalisation • 2023",
    image: "https://lh3.googleusercontent.com/d/1AI7gUGmMrxnLw1JkedYAtAXUWwg2fqyX",
    discipline: 'gadgets',
    description: "Création d'une gamme de produits dérivés premium pour une conférence internationale de tech.",
    challenge: "Comment transformer de simples objets promotionnels en véritables pièces de collection que les participants voudraient garder et utiliser au quotidien ?",
    solution: "Nous avons sélectionné des matériaux durables et haut de gamme (aluminium brossé, cuir vegan) et appliqué un design minimaliste avec un marquage laser de haute précision.",
    results: "Un taux de satisfaction record chez les participants, une pérennité de la visibilité de la marque bien après l'événement et une réduction de 30% des déchets par rapport aux éditions précédentes.",
    client: "TechConf Global",
    date: "Novembre 2023",
    services: ["Product Sourcing", "Industrial Design", "Packaging", "Distribution", "Sustainability Consulting"],
    gallery: [
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/0b9d99d1-3705-4b36-932d-25442ce5d666_1600w.jpg",
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5c378e91-7649-4364-bbd7-133513a07804_1600w.jpg",
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/7dbd394a-8f35-4340-9749-36a461b4da91_1600w.jpg"
    ]
  },
  {
    id: 3,
    title: "Eco-Luxe Visuals",
    category: "UGC Video Editing • 2024",
    image: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5162c07d-8a65-4a42-9a8c-c48dbea36297_1600w.jpg",
    discipline: 'video',
    description: "Série de vidéos UGC pour une marque de cosmétiques bio.",
    challenge: "Le contenu généré par les utilisateurs manquait de polish et ne s'alignait pas avec le positionnement 'Luxe' de la marque tout en devant rester authentique.",
    solution: "Une post-production soignée incluant une colorimétrie 'argentique moderne', un sound design immersif et des transitions invisibles qui subliment le contenu original sans le dénaturer.",
    results: "Une augmentation de 250% du temps de visionnage moyen sur TikTok et Instagram, et une conversion directe via les Reels multipliée par trois.",
    client: "EcoLuxe Cosmetic",
    date: "Mars 2024",
    services: ["Video Editing", "Color Grading", "Sound Design", "Motion Graphics", "Content Strategy"],
    gallery: [
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/58880c55-fe51-460d-bc01-e2338d3886cd_1600w.jpg",
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/a6ea5042-fd78-4888-b5e1-47f268a0569b_800w.jpg",
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5162c07d-8a65-4a42-9a8c-c48dbea36297_1600w.jpg"
    ]
  },
  {
    id: 4,
    title: "Vertex Systems",
    category: "Branding • 2023",
    image: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/a6ea5042-fd78-4888-b5e1-47f268a0569b_800w.jpg",
    discipline: 'branding',
    description: "Développement d'un système visuel modulaire pour Vertex Systems.",
    challenge: "Vertex gérait plus de 15 sous-produits sans lien visuel clair, créant une confusion chez leurs clients historiques.",
    solution: "Nous avons créé une 'architecture de marque atomique' — un noyau commun de formes et de couleurs permettant de différencier les produits tout en affirmant leur appartenance au même écosystème.",
    results: "Réduction de 50% du temps de création des assets marketing et une clarté de l'offre produit saluée par les investisseurs lors de la dernière levée de fonds.",
    client: "Vertex Corp",
    date: "Septembre 2023",
    services: ["Visual System", "Iconography", "UI Elements", "Marketing Assets", "Brand Audit"],
    gallery: [
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/78877756-9e45-410e-b630-78c3dfb8e94c_1600w.jpg",
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5c378e91-7649-4364-bbd7-133513a07804_1600w.jpg",
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/7dbd394a-8f35-4340-9749-36a461b4da91_1600w.jpg"
    ]
  }
];

const SERVICES: Service[] = [
  {
    id: 'branding',
    name: 'Identité Visuelle & Branding',
    number: '01',
    description: 'Nous concevons des systèmes d\'identité qui ne se contentent pas d\'être beaux. Ils sont construits pour durer et pour refléter l\'essence même de votre vision.',
    tags: ['Logo créa', 'Charte graphique', 'Créa social media', 'Rebranding'],
    images: [
      'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/78877756-9e45-410e-b630-78c3dfb8e94c_1600w.jpg',
      'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/a6ea5042-fd78-4888-b5e1-47f268a0569b_800w.jpg'
    ]
  },
  {
    id: 'gadgets',
    name: 'Gadgets Premium Personnalisés',
    number: '02',
    description: 'Transformez des objets du quotidien en ambassadeurs de votre marque. Chaque gadget est pensé comme une pièce de design unique et désirable.',
    tags: ['Design packaging', 'Goodies', 'Objets publicitaires', 'Mockups'],
    images: [
      'https://lh3.googleusercontent.com/d/1AI7gUGmMrxnLw1JkedYAtAXUWwg2fqyX',
      'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/0b9d99d1-3705-4b36-932d-25442ce5d666_1600w.jpg'
    ]
  },
  {
    id: 'ugc',
    name: 'Contenu UGC à Fort Impact',
    number: '03',
    description: 'Le storytelling qui connecte. Nous créons des vidéos qui retiennent l\'attention et transforment l\'engagement en action concrète.',
    tags: ['Vidéos TikTok', 'Instagram Reels', 'Intégration de sous-titres'],
    images: [
      'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5162c07d-8a65-4a42-9a8c-c48dbea36297_1600w.jpg',
      'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/58880c55-fe51-460d-bc01-e2338d3886cd_1600w.jpg'
    ]
  },
  {
    id: 'textile-design',
    name: 'Conception Textile',
    number: '04',
    description: 'Création de motifs uniques et designs textiles innovants. De la conception sur-mesure à la production pour vos collections et supports textiles.',
    tags: ['Design t-shirts', 'Création motifs', 'Impression pagne', 'Hoodies'],
    images: [
      'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c52ae567-2856-4299-923c-755d914e66c6_1600w.jpg',
      'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/7dbd394a-8f35-4340-9749-36a461b4da91_1600w.jpg'
    ]
  }
];

const TESTIMONIALS_DATA = [
  {
    handle: "@client_marie",
    text: "Mon identité visuelle a été livrée en moins de 10 jours. Mes clients me disent systématiquement que mon branding inspire confiance dès le premier coup d'œil.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop"
  },
  {
    handle: "@thomas_ugc",
    text: "La vidéo UGC qu'il a montée pour mon lancement a généré plus d'engagement en 48h que tout ce que j'avais posté en 3 mois.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&h=150&auto=format&fit=crop"
  },
  {
    handle: "@studio_kenza",
    text: "Les gadgets personnalisés pour mon événement étaient d'une qualité au-delà de mes attentes. Tout le monde voulait savoir où je les avais commandés.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&h=150&auto=format&fit=crop"
  },
  {
    handle: "@freelance_djo",
    text: "J'avais peur que mon budget soit trop petit. Résultat : une charte graphique complète, propre et professionnelle qui me démarque vraiment de la concurrence.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&h=150&auto=format&fit=crop"
  },
  {
    handle: "@brand_ines",
    text: "Il a su capturer exactement l'essence de ma marque sans que j'aie besoin de tout expliquer. Le résultat dépasse ce que j'avais imaginé.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&h=150&auto=format&fit=crop"
  },
  {
    handle: "@content_marc",
    text: "Depuis la refonte de mon identité visuelle, je n'ai plus à justifier mes tarifs. Les clients arrivent déjà convaincus par ce qu'ils voient en ligne.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop"
  }
];

const FAQ_ITEMS = [
  {
    question: "Comment se passe une collaboration avec vous ?",
    answer: "Nous commençons par une phase de découverte pour comprendre vos besoins, suivie d'une proposition stratégique, du design itératif, et enfin de la livraison finale de vos actifs."
  },
  {
    question: "Combien de temps faut-il pour créer une identité visuelle complète ?",
    answer: "Généralement, une identité visuelle complète prend entre 2 à 4 semaines, selon la complexité du projet et la réactivité des échanges."
  },
  {
    question: "Est-ce que je peux commander un seul service ou dois-je prendre un pack complet ?",
    answer: "Absolument. Vous pouvez choisir un service spécifique comme la création de logo ou un pack complet de branding selon vos besoins actuels."
  },
  {
    question: "Combien de modifications sont incluses dans une prestation ?",
    answer: "Nous incluons généralement 2 à 3 cycles de révisions majeures pour garantir que le résultat final correspond parfaitement à vos attentes."
  },
  {
    question: "Est-ce que vous travaillez avec des particuliers ou uniquement des entreprises ?",
    answer: "Nous travaillons principalement avec des entreprises (TPE, PME, Startups) et des créateurs, mais nous acceptons aussi des projets de particuliers selon le besoin."
  },
  {
    question: "Quels fichiers vais-je recevoir à la livraison ?",
    answer: "Vous recevrez tous les fichiers sources (AI, EPS), des versions haute résolution (PNG, JPG) et un guide d'utilisation de la marque."
  },
  {
    question: "Est-ce que vous pouvez personnaliser des gadgets en petite quantité ?",
    answer: "Oui, nous avons des solutions pour la personnalisation premium, même en petites séries, pour préserver l'aspect exclusif de votre marque."
  },
  {
    question: "Comment se passe le paiement ?",
    answer: "Le paiement s'effectue généralement en deux étapes : un acompte de 50% au lancement et le solde à la livraison finale des fichiers."
  }
];

// --- Sub-components ---

const BrandButton = ({ 
  label, 
  variant = 'primary', 
  size = 'sm',
  className = "",
  iconClassName = "",
  iconInnerClassName = "",
  href = "#",
  onClick,
  icon: Icon = ArrowRight,
  fullWidth = false
}: { 
  label: string; 
  variant?: 'primary' | 'accent' | 'white'; 
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  iconClassName?: string;
  iconInnerClassName?: string;
  href?: string;
  onClick?: () => void;
  icon?: any;
  fullWidth?: boolean;
}) => {
  const isPrimary = variant === 'primary';
  const isAccent = variant === 'accent';
  const isWhite = variant === 'white';
  
  const isSmall = size === 'sm';
  const isMedium = size === 'md';
  const isLarge = size === 'lg';

  // Base styles
  let bgClass = "bg-brand-primary";
  let textClass = "text-brand-white-warm";
  let iconCircleClass = "bg-brand-white-warm text-brand-primary group-hover:bg-brand-accent group-hover:text-brand-white-warm";

  if (isAccent) {
    bgClass = "bg-brand-accent";
    textClass = "text-brand-primary"; // Dark text on orange
    iconCircleClass = "bg-brand-primary text-brand-white-warm group-hover:bg-brand-white-warm group-hover:text-brand-primary";
  } else if (isWhite) {
    bgClass = "bg-white";
    textClass = "text-brand-primary";
    iconCircleClass = "bg-brand-accent text-white group-hover:bg-brand-primary group-hover:text-white";
  }

  return (
    <motion.a
      href={href}
      onClick={onClick}
      className={`
        relative ${fullWidth ? 'flex w-full justify-between items-center' : 'inline-flex items-center'} shadow-xl
        ${isSmall ? 'gap-2 sm:gap-3 px-4 sm:px-5 py-2 text-[10px] sm:text-[11px]' : isMedium ? 'gap-3 sm:gap-4 px-5 sm:px-6 py-3 text-[11px] sm:text-[12px]' : 'gap-4 sm:gap-5 px-6 sm:px-7 py-4 text-[12px] sm:text-[13px]'}
        rounded-full font-sans font-bold uppercase tracking-[0.1em] whitespace-nowrap
        transition-all duration-300 group
        ${bgClass} ${textClass}
        ${className}
      `}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <span>{label}</span>
      <div className={`
        relative rounded-full flex items-center justify-center transition-all duration-500 shrink-0
        ${isSmall ? 'w-5 h-5 sm:w-6 sm:h-6' : isMedium ? 'w-8 h-8 sm:w-9 sm:h-9' : 'w-9 h-9 sm:w-10 sm:h-10'}
        ${iconCircleClass}
        ${iconClassName}
      `}>
        <Icon className={`
          transition-colors duration-500
          ${isSmall ? 'w-3 h-3 sm:w-3.5 sm:h-3.5' : isMedium ? 'w-3.5 h-3.5 sm:w-4 sm:h-4' : isLarge ? 'w-4 h-4 sm:w-5 sm:h-5' : 'w-3.5 h-3.5 sm:w-4 sm:h-4'}
          ${iconInnerClassName}
        `} />
      </div>
    </motion.a>
  );
};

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
        <span className="text-brand-accent">+100</span> business me font confiance
      </span>
    </div>
  );
};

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
          <a href="#" className="font-display font-bold text-[18px] tracking-[0.08em] text-brand-white-warm">
            CR{'{'}<span className="text-brand-accent lowercase">éi</span>{'}'}ACOM
          </a>
        </div>

        <nav className="hidden lg:flex flex-1 justify-center items-center gap-12">
          {['Portfolio', 'À Propos', 'Services', 'Processus', 'FAQ'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, '-')}`}
              className="text-brand-white-warm hover:text-brand-accent transition-colors font-sans text-sm"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="w-[180px] flex justify-end items-center gap-6">
          <div className="hidden lg:block">
            <BrandButton label="Contact" variant="accent" href="#temoignages" />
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
              {['Portfolio', 'À Propos', 'Services', 'Processus', 'FAQ'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, '-')}`}
                  className="text-display-md text-brand-white-warm"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <BrandButton label="Contact" variant="accent" className="mt-8 mx-auto" href="#temoignages" onClick={() => setIsMenuOpen(false)} />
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
    "100+ Business me font confiance",
    "6+ Années d'expérience",
    "+500 Clients satisfaits",
    "+200 Projets réalisés",
    "Expertise Identité Visuelle",
    "Contenu UGC Premium",
    "Design Impactant",
    "Innovation Créative"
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
            aria-label="Close modal"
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
                    alt={project.title} 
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
                          <p className="font-sans font-medium text-brand-primary">{project.date || "2024"}</p>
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
                                Le Défi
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
                                alt="Challenge visualization" 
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
                                alt="Solution visualization" 
                                className="w-full h-full object-cover" 
                                referrerPolicy="no-referrer" 
                              />
                            </motion.div>
                            <div className="space-y-6">
                              <h3 className="text-xl md:text-2xl font-bold text-brand-primary flex items-center gap-3">
                                <span className="w-8 h-8 rounded-full bg-brand-accent/10 text-brand-accent flex items-center justify-center text-xs">02</span>
                                La Solution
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
                                L'Impact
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
                                alt="Impact results visualization" 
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
                            <h3 className="font-mono text-[10px] text-brand-primary/40 uppercase font-bold tracking-widest">Exploration Visuelle</h3>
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
                                    alt={`Gallery visual ${idx + 1}`} 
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
                          <span className="font-mono text-[10px] text-brand-accent uppercase font-bold tracking-[0.3em] mb-6 block">What's Next?</span>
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
    <section id="portfolio" className="section-padding-fluid bg-white">
      <div className="container-fluid">
        <div className="flex items-end justify-between mb-8 gap-8">
          <div>
            <h2 className="text-display-sm lg:text-display-sm leading-[1] text-brand-primary">Mes chefs-d'œuvre <br /> Récents<span className="text-brand-accent">.</span></h2>
          </div>
          <motion.a 
            href="#portfolio" 
            className="hidden md:flex items-center gap-4 group cursor-pointer whitespace-nowrap"
            whileHover={{ x: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <span className="font-sans font-semibold uppercase tracking-[0.08em] text-[10px] sm:text-[12px] text-brand-primary">
              Voir tous les projets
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
                  alt={project.title} 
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
            href="#portfolio" 
            className="flex items-center gap-4 group cursor-pointer whitespace-nowrap"
            whileHover={{ x: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <span className="font-sans font-semibold uppercase tracking-[0.08em] text-[10px] sm:text-[12px] text-brand-primary">
              Voir tous les projets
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
    "Une identité forte et cohérente convertit un premier regard en confiance et un prospect en client.",
    "Un site web mal designé fait perdre des contrats au profit des concurrents moins compétents mais mieux présentés.",
    "Des gadgets génériques finissent ignorés et n'apportent aucun retour sur votre investissement.",
    "Un montage et un storytelling décousu dans une vidéo UGC brisent la confiance avant que le message soit entendu.",
    "Un branding non professionnel pousse vos clients à sous-estimer la valeur de vos produits et à négocier vos prix à la baisse."
  ];

  const solutions = [
    "Un branding cohérent installe votre crédibilité avant même le premier échange.",
    "Un site bien designé garde le prospect assez longtemps pour que votre devis soit lu et accepté.",
    "Un gadget premium personnalisé reste dans les mains de vos clients pour créer de l'impact.",
    "Une vidéo UGC bien montée retient l'attention jusqu'à la dernière seconde et pousse à l'action.",
    "Un branding soigné ferme la porte aux négociations prix ou vous donne le levier pour monter vos prix."
  ];

  return (
    <section id="a-propos" className="section-padding-fluid bg-[#F7F7F7]">
      <div className="container-fluid">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div className="max-w-xl">
            <h2 className="text-display-sm lg:text-display-sm text-brand-primary leading-[1.1]">Le Design, <br /> Ça Change Tout<span className="text-brand-accent">.</span></h2>
          </div>
          <div className="max-w-sm md:text-right">
            <p className="text-brand-primary/60 font-sans font-light text-[16px] leading-relaxed">
              Un bref aperçu pratique des dommages qu'une mauvaise créa peut causer à votre business et des avantages d'un branding pro.
            </p>
          </div>
        </div>

        <div className="md:border md:border-dashed md:border-brand-primary/10 md:rounded-[48px] md:bg-white md:shadow-sm p-0 md:p-12 lg:p-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 items-start">
            
            {/* Left Column - Problems */}
            <div className="flex flex-col">
              <h3 className="font-sans font-normal text-brand-primary/50 text-[18px] text-center mb-8">Une Créa Amateur</h3>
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
              <h3 className="font-sans font-bold text-brand-accent text-[18px] text-center mb-8">Une Créa Professionnelle</h3>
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
      num: '1', 
      desc: "Partagez votre projet, vos objectifs et l'univers de votre marque. On définit ensemble la direction créative la plus adaptée à ce que vous voulez transmettre."
    },
    { 
      num: '2', 
      desc: "On développe les concepts visuels, on affine chaque détail et on vous soumet les propositions. Vous donnez vos retours — on ajuste jusqu'à ce que ce soit juste."
    },
    { 
      num: '3', 
      desc: "Vos fichiers finaux sont livrés dans tous les formats dont vous avez besoin. Votre identité est prête à être déployée partout, immédiatement et sans friction."
    }
  ];

  return (
    <section id="processus" className="section-padding-fluid bg-brand-primary overflow-hidden">
      <div className="container-fluid">
        <div className="border border-dashed border-brand-white-warm/20 rounded-[48px] overflow-hidden">
          <div className="grid grid-cols-12 items-stretch">
            
            {/* Left Column — Static Header */}
            <div className="col-span-12 md:col-span-4 pt-8 pb-4 pl-12 pr-4 md:pt-12 md:pl-[4.5rem] md:pr-8 md:pb-4 lg:p-12 flex flex-col items-start text-left lg:border-r border-dashed border-brand-white-warm/20">
              <h2 className="text-display-sm lg:text-display-sm font-bold text-brand-white-warm uppercase leading-[1.1] mb-6 md:mb-8 w-full max-w-xl lg:max-w-none">
                Trois étapes vers <br />
                un résultat qui <span className="text-brand-white-warm/30">marque.</span>
              </h2>
              
              <p className="text-brand-text-secondary font-sans font-light text-[16px] leading-relaxed mb-8 md:mb-8 max-w-lg lg:max-w-xs">
                Il existe mille façons de créer un visuel. Mais ce qui fait la différence, c'est une méthode claire et éprouvée. 
                Notre processus est conçu pour être structuré de notre côté et simple du vôtre — pour que chaque projet 
                aboutisse à une identité forte.
              </p>
              
              <div className="hidden lg:flex w-full justify-center mt-12">
                <BrandButton 
                  label="Démarrer Ici"
                  variant="accent"
                  size="lg"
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
                    key={step.num}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    onMouseEnter={() => setActiveStep(i)}
                    className="relative group w-full max-w-xl cursor-default"
                  >
                    {/* Step Card Container */}
                    <motion.div 
                      layout
                      initial={false}
                      animate={{
                        backgroundColor: isActive ? "rgba(255, 255, 255, 1)" : "rgba(255, 255, 255, 0)",
                        borderColor: isActive ? "rgba(245, 240, 232, 0.1)" : "rgba(245, 240, 232, 0)",
                        boxShadow: isActive ? "0 25px 50px -12px rgba(0, 0, 0, 0.3)" : "0 0px 0px rgba(0,0,0,0)",
                      }}
                      transition={{ 
                        duration: 0.3, 
                        ease: "easeOut" 
                      }}
                      className={`
                        relative flex items-center min-h-[120px] rounded-[32px] ml-8 md:ml-10 border transition-all duration-300
                        ${isActive ? 'p-5 md:p-7 text-brand-primary' : 'p-3 md:p-5 text-brand-white-warm/30'}
                      `}
                    >
                      
                      {/* Floating Step Number Circle */}
                      <AnimatePresence mode="wait">
                        {isActive && (
                          <motion.div 
                            initial={{ opacity: 0, scale: 0.5, x: "-50%", y: "-50%" }}
                            animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
                            exit={{ opacity: 0, scale: 0.5, x: "-50%", y: "-50%" }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            className="absolute left-0 top-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full bg-brand-accent text-white flex items-center justify-center shadow-xl z-20 border-[6px] border-brand-primary"
                          >
                            <span className="text-sm md:text-base font-display font-bold">
                              {step.num}
                            </span>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Step Description Text */}
                      <p 
                        className={`
                          font-sans leading-relaxed text-[16px] md:text-[19px] transition-all duration-300
                          ${isActive 
                            ? 'font-medium pl-6 md:pl-8' // Offset text to make room for the floating number
                            : 'font-light pl-0'
                          }
                        `}
                      >
                        {step.desc}
                      </p>
                    </motion.div>
                  </motion.div>
                );
              })}
              
              {/* Mobile/Tablet Button — Appears after the steps */}
              <div className="lg:hidden w-full max-w-xl mt-8 mb-4 px-4 md:px-8 flex justify-center">
                {/* Small mobile version */}
                <div className="sm:hidden w-full">
                  <BrandButton 
                    label="Démarrer Votre Projet"
                    variant="accent"
                    size="sm"
                    fullWidth={true}
                  />
                </div>
                
                {/* Tablet / Large Mobile version */}
                <div className="hidden sm:inline-block">
                  <BrandButton 
                    label="Démarrer Votre Projet"
                    variant="accent"
                    size="md"
                    className="sm:w-auto sm:inline-flex"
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
            <h2 className="text-display-sm lg:text-display-sm text-brand-primary leading-[1.1]">
              Mes Solutions <br /> Créatives<span className="text-brand-accent">.</span>
            </h2>
          </div>
          <div className="max-w-[440px] md:text-right">
            <p className="text-brand-primary/50 text-[16px] font-sans leading-relaxed">
              Nous fusionnons stratégie et design pur pour créer des expériences visuelles <br className="hidden xl:block" /> distinctives qui marquent les esprits durablement.
            </p>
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
                      alt="" 
                      className="w-full h-full object-cover grayscale-[0.5] hover:grayscale-0 transition-all duration-700" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="aspect-[4/5] overflow-hidden">
                    <img 
                      src={activeService.images[1]} 
                      alt="" 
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
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

interface FAQItemProps {
  item: { question: string; answer: string };
  isOpen: boolean;
  onToggle: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ 
  item, 
  isOpen, 
  onToggle 
}) => {
  return (
    <div className={`
      border border-dashed border-brand-primary/10 rounded-[20px] bg-white transition-all duration-300
      ${isOpen ? 'shadow-lg border-brand-accent/30' : 'hover:border-brand-primary/20 shadow-sm'}
    `}>
      <button 
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 sm:px-6 text-left group"
      >
        <span className={`flex-1 pr-6 text-[15px] sm:text-[16px] font-sans font-medium transition-colors duration-300 ${isOpen ? 'text-brand-accent' : 'text-brand-primary'}`}>
          {item.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-full transition-colors duration-300 ${isOpen ? 'bg-brand-accent text-white' : 'bg-brand-primary/5 text-brand-primary/40 group-hover:text-brand-primary'}`}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="p-6 sm:px-8 pt-0 pb-8 text-brand-primary/60 font-sans font-light leading-relaxed text-[14px]">
              {item.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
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
              Des Questions ? <br />
              On a les Réponses<span className="text-brand-accent">.</span>
            </h2>
            
            <p className="text-brand-primary/50 text-[16px] leading-relaxed max-w-sm">
              Des réponses claires et directes pour vous aider à démarrer votre projet en toute confiance.
            </p>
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

const TestimonialCard = ({ testimonial }: { testimonial: any }) => {
  return (
    <div 
      className="bg-white border-2 border-dashed border-gray-100 rounded-[24px] p-5 flex gap-5 items-start hover:border-brand-accent/30 transition-all duration-300"
    >
      <div className="shrink-0">
        <img 
          src={testimonial.avatar} 
          alt={testimonial.handle} 
          className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
        />
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-gray-400 font-sans font-medium text-[14px]">{testimonial.handle}</span>
        <p className="text-brand-primary font-sans font-bold text-[17px] leading-[1.3] tracking-tight">
          {testimonial.text}
        </p>
      </div>
    </div>
  );
};

const Testimonials = () => {
  const containerRef = React.useRef<HTMLElement>(null);
  
  const testimonialsData = [
    {
      handle: "@mark_locus",
      text: "Bro who edits your videos? The pacing and cuts are SO clean.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100"
    },
    {
      handle: "@tonysa",
      text: "Whoever's editing your videos now... they deserve a raise this was smooth af",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100"
    },
    {
      handle: "@johnbai",
      text: "Editing leveled up big time. Timing, cuts, music — everything's just right",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100"
    },
    {
      handle: "@creative_mind",
      text: "CREIACOM transformed our brand identity. The attention to detail is unmatched.",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100&h=100"
    }
  ];

  return (
    <section 
      ref={containerRef} 
      id="temoignages" 
      className="section-padding-fluid bg-white relative overflow-hidden"
    >
      <div className="container-fluid relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          
          {/* Left Column: CTA Card */}
          <div className="lg:sticky lg:top-32 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-[#1A1A1A] rounded-[32px] p-8 md:p-12 text-center relative overflow-hidden shadow-2xl"
            >
              <div className="relative z-10">
                <div className="w-20 h-20 rounded-full overflow-hidden mb-8 mx-auto border-4 border-white/5">
                  <img 
                    src="https://lh3.googleusercontent.com/d/1QnQiOkuFy2TFrHUU88mMPVbqKw2rrSAF" 
                    alt="Intro Call"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <h3 className="text-heading-md sm:text-display-sm text-white mb-10 leading-tight">
                  Réserver un appel
                </h3>

                <div className="space-y-4 mb-10 text-left">
                  <div className="space-y-2">
                    <input 
                      type="text" 
                      placeholder="Nom Complet" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-5 sm:py-4 sm:px-6 text-white placeholder:text-white/30 focus:outline-none focus:border-brand-accent transition-colors font-sans text-[14px] sm:text-[15px]" 
                    />
                  </div>
                  <div className="space-y-2">
                    <input 
                      type="email" 
                      placeholder="Adresse Email" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-5 sm:py-4 sm:px-6 text-white placeholder:text-white/30 focus:outline-none focus:border-brand-accent transition-colors font-sans text-[14px] sm:text-[15px]" 
                    />
                  </div>
                  <div className="space-y-2">
                    <textarea 
                      placeholder="Message" 
                      rows={3}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-5 sm:py-4 sm:px-6 text-white placeholder:text-white/30 focus:outline-none focus:border-brand-accent transition-colors font-sans text-[14px] sm:text-[15px] resize-none"
                    />
                  </div>
                </div>

                <BrandButton 
                  label="Réserver un appel"
                  variant="white"
                  size="md"
                  icon={ArrowUpRight}
                  className="mt-4 md:mt-2 sm:w-auto sm:inline-flex"
                  fullWidth={true}
                />
              </div>
            </motion.div>
          </div>

          {/* Right Column: Testimonial List */}
          <div className="flex flex-col gap-6 w-full lg:max-w-xl order-1 lg:order-2">
            <div className="mb-4 text-left">
              <h2 className="text-display-sm text-brand-primary mt-4">Ce qu'ils disent <br /> de nous<span className="text-brand-accent">.</span></h2>
            </div>
            {testimonialsData.map((t, i) => (
              <motion.div
                key={i}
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
      </div>
    </section>
  );
};

const CompanyWorkBand = () => {
  const companies = [
    "Complexe Scolaire Samuel et Timothée",
    "Resto Bar Poponon",
    "Bar Sodok Resto",
    "Klean Max",
    "Tokannu",
    "la Gab",
    "OMOA"
  ];

  return (
    <div className="w-full bg-[#F7F7F7] border-y border-[#E8E8E8] h-[52px] flex items-center relative overflow-hidden z-30 shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
      {/* Edge Fading Overlays - Aligned with Container */}
      <div className="absolute left-0 top-0 bottom-0 w-[calc(max(2rem,(100vw-1280px)/2+2rem))] bg-gradient-to-r from-[#F7F7F7] via-[#F7F7F7]/50 to-transparent z-10 pointer-events-none opacity-60" />
      <div className="absolute right-0 top-0 bottom-0 w-[calc(max(2rem,(100vw-1280px)/2+2rem))] bg-gradient-to-l from-[#F7F7F7] via-[#F7F7F7]/50 to-transparent z-10 pointer-events-none opacity-60" />

      <motion.div 
        className="flex whitespace-nowrap items-center"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-2">
            {companies.map((company, idx) => (
              <div 
                key={idx} 
                className="flex items-center bg-white border border-[#EDEDED] rounded-full px-4 py-1.5 shrink-0"
              >
                <Plus className="w-2.5 h-2.5 text-brand-accent mr-2 stroke-[3]" />
                <span className="font-sans text-[12.5px] font-normal tracking-[0.03em] text-[#444444]">
                  {company}
                </span>
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const Footer = () => (
  <footer className="bg-brand-primary pt-16 pb-8 overflow-hidden">
    {/* ZONE 1 — Main footer content area */}
    <div className="container-custom pb-14">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-10 lg:gap-x-0">
        {/* Column 1 — Brand (Left Aligned) */}
        <div className="lg:col-span-5 flex flex-col">
          <a href="#" className="font-display font-bold text-[28px] tracking-[0.08em] text-brand-white-warm mb-6">
            CR{'{'}<span className="text-brand-accent lowercase">éi</span>{'}'}ACOM
          </a>
          <p className="text-brand-text-secondary text-sm leading-relaxed mb-10 font-sans font-light max-w-md">
            Élever les Marques Par un Design Audacieux. Créatif spécialisé en identité visuelle et contenu digital premium.
          </p>
          
          <div className="mt-auto">
            <span className="block font-mono text-[10px] text-brand-text-secondary/60 uppercase tracking-widest mb-4">
              {'{'}<span className="text-brand-accent">Social Media</span>{'}'}
            </span>
            <div className="flex gap-3">
              {[Twitter, Facebook, Instagram, Youtube].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-full bg-brand-white-warm/5 border border-brand-white-warm/10 flex items-center justify-center text-brand-white-warm hover:bg-brand-accent hover:border-brand-accent transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Column 2 — Navigation (Narrow / Middle) */}
        <div className="lg:col-span-2 flex flex-col lg:items-center">
          <div className="flex flex-col">
            <span className="block font-mono text-[10px] text-brand-text-secondary/60 uppercase tracking-widest mb-8">
              {'{'}<span className="text-brand-accent">Navigation</span>{'}'}
            </span>
            <nav className="flex flex-col gap-4">
              {['À Propos', 'Services', 'Portfolio', 'Processus', 'FAQ', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={item === 'Contact' ? '#temoignages' : `#${item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, '-')}`}
                  className="text-brand-white-warm/80 hover:text-brand-accent transition-colors font-sans text-[16px] w-fit"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Column 3 — Contact/CTA (Right Aligned to container) */}
        <div className="lg:col-span-5 flex flex-col items-start lg:items-end text-left lg:text-right">
          <span className="block font-mono text-[10px] text-brand-accent uppercase tracking-widest mb-8">
            — Let's Work Together
          </span>
          
          <a 
            href="mailto:hello@creacom.com" 
            className="text-[clamp(1.25rem,3.5vw,2.2rem)] lg:text-[clamp(1.8rem,3vw,2.6rem)] lg:tracking-[0.01em] font-display font-bold text-brand-white-warm hover:text-brand-accent transition-colors duration-500 break-words mb-8 leading-tight block w-full"
          >
            hello@creacom.com
          </a>

          {/* Business Rule / Separator */}
          <div className="w-full h-px bg-brand-white-warm/10 mb-12"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-0 w-full">
            <div className="space-y-4 lg:pr-8">
              <span className="block font-mono text-[10px] text-brand-text-secondary/60 uppercase tracking-widest">
                {'{'}<span className="text-brand-accent">Our Office</span>{'}'}
              </span>
              <p className="text-brand-white-warm/80 text-[13px] leading-relaxed font-sans">
                2972 Westheimer Rd. Santa<br />
                Ana, Illinois 85486
              </p>
            </div>
            
            <div className="space-y-4">
              <span className="block font-mono text-[10px] text-brand-text-secondary/60 uppercase tracking-widest">
                {'{'}<span className="text-brand-accent">Contact</span>{'}'}
              </span>
              <div className="text-brand-white-warm/80 text-[13px] space-y-1 font-sans">
                <p><span className="text-brand-text-secondary/40 mr-1">Email:</span> hello@creacom.com</p>
                <p><span className="text-brand-text-secondary/40 mr-1">Phone:</span> +229 00 00 00 00</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* ZONE 2 — Large display text band */}
    <div className="w-full select-none pointer-events-none overflow-hidden py-12 border-t border-brand-white-warm/5">
      <div className="container-custom">
        <h2 className="text-[4vw] font-display font-black text-brand-white-warm leading-none whitespace-nowrap tracking-tighter text-center">
          {'{'} <span className="text-brand-accent">Une marque vivante</span> {'}'}
        </h2>
      </div>
    </div>

    {/* ZONE 3 — Bottom bar */}
    <div className="container-custom pt-8 border-t border-brand-white-warm/5">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 md:contents order-1">
          <a href="#" className="text-brand-text-secondary/40 hover:text-brand-white-warm transition-colors font-mono text-[10px] uppercase tracking-widest md:order-1">
            Privacy Policy
          </a>
          <a href="#" className="text-brand-text-secondary/40 hover:text-brand-white-warm transition-colors font-mono text-[10px] uppercase tracking-widest md:order-3">
            Terms & Conditions
          </a>
        </div>

        <p className="text-brand-text-secondary/40 font-mono text-[10px] uppercase tracking-widest font-medium order-2 md:order-2">
          Copyright ©WebEdit. {new Date().getFullYear()}
        </p>
      </div>
    </div>
  </footer>
);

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
      <ScrollingStatsBand />
      <Portfolio onProjectSelect={(p) => setSelectedProject(p)} />
      <WhyDesignMatters />
      <MesSolutions />
      <Process />
      <FAQ />
      <Testimonials />
      <CompanyWorkBand />
      <Footer />
      
      <ProjectModal 
        project={selectedProject} 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </div>
  );
}
