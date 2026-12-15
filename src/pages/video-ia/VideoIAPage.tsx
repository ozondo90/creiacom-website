import React, { useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from 'motion/react';
import {
  Play,
  X,
  Check,
  Minus,
  Sparkles,
  MessageCircle,
  Facebook,
  Music2,
  Globe,
  Monitor,
  Presentation,
  RefreshCw,
  Wallet,
  Clapperboard,
  Clock,
  Quote,
} from 'lucide-react';
import { BrandButton } from '../../components/BrandButton';
import { FAQItem } from '../../components/FAQItem';
import { CompanyWorkBand } from '../../components/CompanyWorkBand';
import { Footer } from '../../components/Footer';
import {
  whatsappLink,
  DEFAULT_MESSAGE,
  SHOWREEL,
  DEMOS,
  HERO,
  STATS,
  PROBLEM,
  SOLUTION,
  DEMO_SECTION,
  USAGE,
  STEPS,
  COMPARISON,
  PRICING,
  TESTIMONIALS,
  GUARANTEES,
  FAQ,
  FINAL_CTA,
  type VideoItem,
  type Offer,
} from './content';

// Signature ease used across the site
const EASE = [0.22, 1, 0.36, 1] as const;

const ORDER_LINK = whatsappLink(DEFAULT_MESSAGE);

// --- Shared building blocks --------------------------------------------------

/** `{ LABEL }` eyebrow — same brace motif as the logo and footer labels. */
const BraceLabel = ({ text, dark = false }: { text: string; dark?: boolean }) => (
  <span
    className={`inline-block font-mono text-[10px] uppercase font-bold tracking-[0.2em] mb-6 ${
      dark ? 'text-brand-white-warm/40' : 'text-brand-primary/40'
    }`}
  >
    <span className="text-brand-accent">{'{'}</span> {text} <span className="text-brand-accent">{'}'}</span>
  </span>
);

/** H2 with the trailing orange period used on every homepage section. */
const Title = ({ children, dark = false, className = '' }: { children: React.ReactNode; dark?: boolean; className?: string }) => (
  <h2
    className={`text-display-sm leading-[1.1] ${dark ? 'text-brand-white-warm' : 'text-brand-primary'} ${className}`}
  >
    {children}
    <span className="text-brand-accent">.</span>
  </h2>
);

/** Title left, intro right — the homepage section-header layout. */
const SectionHeader = ({ label, title, intro }: { label: string; title: string; intro?: string }) => (
  <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
    <div className="max-w-xl">
      <BraceLabel text={label} />
      <Title>{title}</Title>
    </div>
    {intro && (
      <div className="max-w-sm md:text-right">
        <p className="text-brand-primary/60 font-sans font-light text-[16px] leading-relaxed">{intro}</p>
      </div>
    )}
  </div>
);

/** Fade-up on scroll, once — the homepage reveal pattern. */
const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.7, delay, ease: EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

const CheckDot = ({ dark = false }: { dark?: boolean }) => (
  <div
    className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5 ${
      dark
        ? 'bg-brand-accent text-brand-white-warm shadow-[0_2px_10px_rgba(255,92,26,0.3)]'
        : 'bg-brand-accent/10 text-brand-accent'
    }`}
  >
    <Check className="w-3.5 h-3.5 stroke-[3]" />
  </div>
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

const OrderButton = ({
  label = HERO.cta,
  size = 'md',
  variant = 'accent',
  fullWidth = false,
  href = ORDER_LINK,
  className = '',
}: {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'accent' | 'white';
  fullWidth?: boolean;
  href?: string;
  className?: string;
}) => (
  <BrandButton
    label={label}
    variant={variant}
    size={size}
    href={href}
    external
    icon={MessageCircle}
    fullWidth={fullWidth}
    className={className}
  />
);

// --- Header (minimal: logo + one action, no menu to leave the page) ----------

const Header = () => {
  const { scrollY } = useScroll();
  const navBg = useTransform(scrollY, [0, 70, 100], ['rgba(5, 5, 5, 0)', 'rgba(5, 5, 5, 0)', 'rgba(5, 5, 5, 0.95)']);
  const navShadow = useTransform(scrollY, [0, 70, 100], ['none', 'none', '0 4px 20px rgba(0, 0, 0, 0.2)']);
  const navBlur = useTransform(scrollY, [0, 70, 100], ['blur(0px)', 'blur(0px)', 'blur(12px)']);

  return (
    <motion.header
      style={{ backgroundColor: navBg, boxShadow: navShadow, backdropFilter: navBlur, WebkitBackdropFilter: navBlur }}
      className="fixed top-0 left-0 right-0 z-50 h-20 lg:h-24 flex items-center"
    >
      <div className="container-custom w-full flex items-center justify-between">
        <a href="/" className="font-display font-bold text-[18px] tracking-[0.08em] text-brand-white-warm">
          CR{'{'}<span className="text-brand-accent lowercase">éi</span>{'}'}ACOM
        </a>
        <div className="hidden sm:block">
          <OrderButton size="sm" />
        </div>
      </div>
    </motion.header>
  );
};

// --- Sticky mobile CTA -------------------------------------------------------

const MobileStickyCTA = () => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setVisible(y > 500));

  return (
    <motion.div
      initial={false}
      animate={{ y: visible ? 0 : '110%' }}
      transition={{ duration: 0.4, ease: EASE }}
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 p-4 bg-brand-primary/95 backdrop-blur-xl border-t border-brand-white-warm/10"
    >
      <OrderButton size="md" fullWidth />
    </motion.div>
  );
};

// --- Video modal -------------------------------------------------------------

const VideoModal = ({ item, onClose }: { item: VideoItem | null; onClose: () => void }) => (
  <AnimatePresence>
    {item && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-brand-primary/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12"
        onClick={onClose}
      >
        <button
          onClick={onClose}
          className="fixed top-6 right-6 md:top-10 md:right-10 z-[120] w-10 h-10 md:w-12 md:h-12 rounded-full bg-brand-accent text-brand-white-warm flex items-center justify-center hover:rotate-90 hover:scale-110 active:scale-95 transition-all duration-500 shadow-[0_0_30px_rgba(255,94,31,0.3)]"
          aria-label="Fermer la vidéo"
        >
          <X className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        <motion.div
          initial={{ y: 50, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 50, opacity: 0, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-5xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative aspect-video rounded-[32px] overflow-hidden bg-black shadow-2xl">
            {item.video ? (
              <video src={item.video} poster={item.poster} controls autoPlay playsInline className="w-full h-full object-contain" />
            ) : (
              <>
                <img src={item.poster} alt={item.title} className="w-full h-full object-cover opacity-40" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-white-warm/80 px-5 py-2 rounded-full border border-brand-white-warm/20 bg-brand-primary/60">
                    {DEMO_SECTION.comingSoon}
                  </span>
                </div>
              </>
            )}
          </div>
          <div className="mt-6 flex items-center justify-between gap-4">
            <div>
              <span className="font-mono text-[10px] text-brand-accent uppercase tracking-[0.2em] font-bold block mb-1">{item.sector}</span>
              <h3 className="text-heading-md text-brand-white-warm">{item.title}</h3>
            </div>
            <div className="hidden sm:block">
              <OrderButton size="sm" label="Je veux la même" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

/** Round play button: off-white circle turning orange on hover (BrandButton icon pattern). */
const PlayBadge = ({ large = false }: { large?: boolean }) => (
  <div
    className={`relative rounded-full flex items-center justify-center transition-all duration-500 bg-brand-white-warm text-brand-primary group-hover:bg-brand-accent group-hover:text-brand-white-warm group-hover:shadow-[0_0_24px_4px_rgba(255,92,26,0.35)] ${
      large ? 'w-20 h-20 md:w-24 md:h-24' : 'w-14 h-14'
    }`}
  >
    {large && <span className="absolute inset-0 rounded-full bg-brand-white-warm/40 animate-ping" />}
    <Play className={`relative fill-current ${large ? 'w-7 h-7 md:w-8 md:h-8 ml-1' : 'w-5 h-5 ml-0.5'}`} />
  </div>
);

// --- 1. Hero -----------------------------------------------------------------

const Hero = ({ onPlay }: { onPlay: (v: VideoItem) => void }) => (
  <section className="relative bg-brand-primary overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24">
    <Halo />
    <div className="container-custom relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <div className="lg:col-span-6 min-w-0">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            <BraceLabel text={HERO.label} dark />
          </motion.div>

          <div className="overflow-hidden mb-6">
            <motion.h1
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.215, 0.61, 0.355, 1] }}
              className="text-display-lg text-brand-white-warm"
            >
              {HERO.title}
              <span className="text-brand-accent">.</span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
            className="text-brand-white-warm/70 font-sans font-light text-[16px] md:text-[18px] leading-relaxed max-w-xl mb-10"
          >
            {HERO.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
            className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8 mb-10"
          >
            <OrderButton size="lg" />
            <a
              href="#exemples"
              className="group inline-flex items-center gap-3 font-sans font-semibold uppercase tracking-[0.08em] text-[11px] sm:text-[12px] text-brand-white-warm"
            >
              <span className="w-9 h-9 rounded-full border border-brand-white-warm/20 flex items-center justify-center transition-all duration-300 group-hover:bg-brand-accent group-hover:border-brand-accent">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </span>
              {HERO.secondaryCta}
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="flex flex-wrap gap-x-6 gap-y-3"
          >
            {HERO.reassurance.map((r) => (
              <li key={r} className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-brand-white-warm/60">
                <Check className="w-3.5 h-3.5 text-brand-accent stroke-[3]" />
                {r}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Showreel */}
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
          onClick={() => onPlay(SHOWREEL)}
          className="lg:col-span-6 group relative block w-full aspect-video rounded-[32px] overflow-hidden border border-brand-white-warm/10 shadow-2xl text-left"
          aria-label="Lire le showreel"
        >
          <img
            src={SHOWREEL.poster}
            alt={SHOWREEL.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 via-brand-primary/10 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <PlayBadge large />
          </div>
          <span className="absolute left-6 bottom-6 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-white-warm/80">
            <span className="text-brand-accent">{'{'}</span> Showreel <span className="text-brand-accent">{'}'}</span>
          </span>
        </motion.button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 mt-16 lg:mt-24 pt-10 border-t border-dashed border-brand-white-warm/15">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} className={i > 0 ? 'pl-4 sm:pl-8 border-l border-dashed border-brand-white-warm/15' : ''}>
            <div className="font-display font-extrabold text-[22px] sm:text-[40px] lg:text-[52px] leading-none tracking-[-0.02em] text-brand-white-warm mb-2">
              {s.value}
            </div>
            <div className="font-mono text-[9px] sm:text-[11px] uppercase tracking-[0.12em] text-brand-text-secondary">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

// --- 3. Problem --------------------------------------------------------------

const Problem = () => (
  <section className="section-padding-fluid bg-white">
    <div className="container-fluid">
      <SectionHeader label={PROBLEM.label} title={PROBLEM.title} intro={PROBLEM.intro} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PROBLEM.items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.12}>
            <div className="h-full border border-dashed border-brand-primary/10 rounded-[32px] p-6 md:p-8 transition-colors duration-300 hover:border-brand-accent/30">
              <div className="w-10 h-10 rounded-full bg-[#FF5C1A]/10 flex items-center justify-center text-brand-accent mb-6">
                <X className="w-4 h-4 stroke-[3]" />
              </div>
              <h3 className="text-heading-md text-brand-primary mb-3">{item.title}</h3>
              <p className="text-brand-primary/60 font-sans font-light leading-relaxed text-[15px]">{item.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

// --- 4. Solution -------------------------------------------------------------

const Solution = () => (
  <section className="section-padding-fluid bg-[#F7F7F7]">
    <div className="container-fluid">
      <div className="md:border md:border-dashed md:border-brand-primary/10 md:rounded-[48px] md:bg-white md:shadow-sm p-0 md:p-12 lg:p-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <BraceLabel text={SOLUTION.label} />
            <Title className="mb-6">{SOLUTION.title}</Title>
            <p className="text-brand-primary/60 font-sans font-light text-[16px] leading-relaxed mb-10">{SOLUTION.text}</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 mb-10">
              {SOLUTION.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-4">
                  <CheckDot />
                  <span className="text-brand-primary font-sans text-[15px] leading-relaxed">{d}</span>
                </li>
              ))}
            </ul>
            <OrderButton variant="primary" />
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative bg-brand-primary rounded-[32px] p-8 md:p-12 shadow-2xl overflow-hidden">
              <div className="w-12 h-12 rounded-full bg-brand-accent flex items-center justify-center text-brand-white-warm mb-8 shadow-[0_0_24px_4px_rgba(255,92,26,0.35)]">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-heading-lg text-brand-white-warm mb-5">{SOLUTION.aiTitle}</h3>
              <p className="text-brand-white-warm/70 font-sans font-light text-[16px] leading-relaxed">{SOLUTION.aiText}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);

// --- 5. Demos ----------------------------------------------------------------

const Demos = ({ onPlay }: { onPlay: (v: VideoItem) => void }) => {
  const sectors = [DEMO_SECTION.allLabel, ...Array.from(new Set(DEMOS.map((d) => d.sector)))];
  const [active, setActive] = useState(DEMO_SECTION.allLabel);
  const visible = active === DEMO_SECTION.allLabel ? DEMOS : DEMOS.filter((d) => d.sector === active);

  return (
    <section id="exemples" className="section-padding-fluid bg-white scroll-mt-20">
      <div className="container-fluid">
        <SectionHeader label={DEMO_SECTION.label} title={DEMO_SECTION.title} intro={DEMO_SECTION.intro} />

        <div className="flex flex-wrap gap-2 mb-10">
          {sectors.map((s) => (
            <button
              key={s}
              onClick={() => setActive(s)}
              className={`px-4 py-1.5 lg:px-5 lg:py-2 rounded-full border text-[11px] lg:text-xs font-sans font-medium transition-colors duration-300 ${
                active === s
                  ? 'bg-brand-primary border-brand-primary text-brand-white-warm'
                  : 'border-brand-primary/10 text-brand-primary/50 hover:border-brand-accent hover:text-brand-accent'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {visible.map((demo) => (
              <motion.button
                layout
                type="button"
                key={demo.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: EASE }}
                onClick={() => onPlay(demo)}
                className="group text-left"
              >
                <div className="relative aspect-[4/3] rounded-[14px] overflow-hidden bg-white border border-[#E8E8E8] mb-5 shadow-sm">
                  <img
                    src={demo.poster}
                    alt={demo.title}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-primary/10 group-hover:bg-brand-primary/30 transition-colors duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <PlayBadge />
                  </div>
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 text-brand-primary text-[10px] font-sans font-medium uppercase tracking-[0.08em]">
                    {demo.sector}
                  </span>
                </div>
                <h3 className="text-heading-md text-brand-primary mb-1">{demo.title}</h3>
                <p className="font-mono text-[10px] text-brand-primary/60 uppercase tracking-widest">
                  {demo.video ? 'Vidéo Pro IA' : DEMO_SECTION.comingSoon}
                </p>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

// --- 6. Where to use it ------------------------------------------------------

const USAGE_ICONS = {
  facebook: Facebook,
  whatsapp: MessageCircle,
  tiktok: Music2,
  web: Globe,
  screen: Monitor,
  presentation: Presentation,
};

const Usage = () => (
  <section className="section-padding-fluid bg-[#F7F7F7]">
    <div className="container-fluid">
      <SectionHeader label={USAGE.label} title={USAGE.title} intro={USAGE.intro} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {USAGE.items.map((u, i) => {
          const Icon = USAGE_ICONS[u.icon];
          return (
            <Reveal key={u.title} delay={i * 0.08}>
              <div className="group h-full bg-white border border-dashed border-brand-primary/10 rounded-[24px] p-6 flex items-start gap-5 transition-all duration-300 hover:border-brand-accent/30 hover:shadow-lg">
                <div className="shrink-0 w-11 h-11 rounded-full bg-brand-primary/5 text-brand-primary flex items-center justify-center transition-colors duration-300 group-hover:bg-brand-accent group-hover:text-brand-white-warm">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-[16px] text-brand-primary mb-1">{u.title}</h3>
                  <p className="text-brand-primary/60 font-sans font-light text-[14px] leading-relaxed">{u.text}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

// --- 7. How it works (same interaction as the homepage Process section) ------

const Steps = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="section-padding-fluid bg-brand-primary overflow-hidden">
      <div className="container-fluid">
        <div className="border border-dashed border-brand-white-warm/20 rounded-[48px] overflow-hidden">
          <div className="grid grid-cols-12 items-stretch">
            <div className="col-span-12 lg:col-span-4 p-8 md:p-12 flex flex-col items-start lg:border-r border-dashed border-brand-white-warm/20">
              <BraceLabel text="Processus" dark />
              <h2 className="text-display-sm font-bold text-brand-white-warm uppercase leading-[1.1] mb-6 md:mb-8">
                {STEPS.title} <span className="text-brand-white-warm/30">{STEPS.titleMuted}</span>
              </h2>
              <p className="text-brand-text-secondary font-sans font-light text-[16px] leading-relaxed mb-8 max-w-lg lg:max-w-xs">
                {STEPS.intro}
              </p>
              <div className="hidden lg:block mt-auto">
                <OrderButton label={STEPS.cta} />
              </div>
            </div>

            <div className="col-span-12 lg:col-span-8 py-8 px-4 md:py-12 md:px-8 lg:p-12 flex flex-col justify-center items-center space-y-4">
              {STEPS.items.map((desc, i) => {
                const isActive = activeStep === i;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    onMouseEnter={() => setActiveStep(i)}
                    onClick={() => setActiveStep(i)}
                    className="relative w-full max-w-xl cursor-default"
                  >
                    <motion.div
                      layout
                      initial={false}
                      animate={{
                        backgroundColor: isActive ? 'rgba(255, 255, 255, 1)' : 'rgba(255, 255, 255, 0)',
                        borderColor: isActive ? 'rgba(245, 240, 232, 0.1)' : 'rgba(245, 240, 232, 0)',
                        boxShadow: isActive ? '0 25px 50px -12px rgba(0, 0, 0, 0.3)' : '0 0px 0px rgba(0,0,0,0)',
                      }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className={`relative flex items-center min-h-[110px] rounded-[32px] ml-8 md:ml-10 border transition-all duration-300 ${
                        isActive ? 'p-5 md:p-7 text-brand-primary' : 'p-3 md:p-5 text-brand-white-warm/30'
                      }`}
                    >
                      <AnimatePresence mode="wait">
                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.5, x: '-50%', y: '-50%' }}
                            animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
                            exit={{ opacity: 0, scale: 0.5, x: '-50%', y: '-50%' }}
                            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                            className="absolute left-0 top-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full bg-brand-accent text-white flex items-center justify-center shadow-xl z-20 border-[6px] border-brand-primary"
                          >
                            <span className="text-sm md:text-base font-display font-bold">{i + 1}</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                      <p
                        className={`font-sans leading-relaxed text-[16px] md:text-[18px] transition-all duration-300 ${
                          isActive ? 'font-medium pl-6 md:pl-8' : 'font-light pl-0'
                        }`}
                      >
                        {desc}
                      </p>
                    </motion.div>
                  </motion.div>
                );
              })}

              <div className="lg:hidden w-full max-w-xl pt-6 flex justify-center">
                <OrderButton label={STEPS.cta} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- 8. Comparison -----------------------------------------------------------

const ScoreIcon = ({ score, highlight }: { score: boolean | null; highlight: boolean }) => {
  if (score === true) return <CheckDot dark={highlight} />;
  if (score === false)
    return (
      <div className="shrink-0 w-6 h-6 rounded-full bg-brand-primary/5 text-brand-primary/30 flex items-center justify-center mt-0.5">
        <X className="w-3.5 h-3.5 stroke-[3]" />
      </div>
    );
  return (
    <div className="shrink-0 w-6 h-6 rounded-full bg-brand-primary/5 text-brand-primary/30 flex items-center justify-center mt-0.5">
      <Minus className="w-3.5 h-3.5 stroke-[3]" />
    </div>
  );
};

const Comparison = () => {
  const last = COMPARISON.columns.length - 1;
  const grid = 'grid grid-cols-[1.1fr_1fr_1fr_1.1fr]';

  return (
    <section className="section-padding-fluid bg-white">
      <div className="container-fluid">
        <SectionHeader label={COMPARISON.label} title={COMPARISON.title} />
        <Reveal>
          <div className="overflow-x-auto -mx-8 px-8 md:mx-0 md:px-0">
            <div className="min-w-[680px]">
              {/* Header row */}
              <div className={grid}>
                <div />
                {COMPARISON.columns.map((col, c) => (
                  <div
                    key={col}
                    className={`px-5 pt-6 pb-4 font-display font-bold text-[15px] leading-tight ${
                      c === last ? 'bg-brand-primary text-brand-white-warm rounded-t-[24px]' : 'text-brand-primary/50'
                    }`}
                  >
                    {c === last ? (
                      <>
                        {col}
                        <span className="text-brand-accent">.</span>
                      </>
                    ) : (
                      col
                    )}
                  </div>
                ))}
              </div>
              {/* Rows */}
              {COMPARISON.rows.map((row, r) => {
                const isLastRow = r === COMPARISON.rows.length - 1;
                return (
                  <div key={row.criterion} className={grid}>
                    <div className="px-0 py-5 border-t border-dashed border-brand-primary/10 font-mono text-[11px] uppercase tracking-[0.12em] text-brand-primary/50 flex items-center">
                      {row.criterion}
                    </div>
                    {row.values.map((v, c) => {
                      const highlight = c === last;
                      return (
                        <div
                          key={c}
                          className={`px-5 py-5 flex items-start gap-3 font-sans text-[14px] leading-relaxed ${
                            highlight
                              ? `bg-brand-primary text-brand-white-warm font-medium border-t border-dashed border-brand-white-warm/10 ${
                                  isLastRow ? 'rounded-b-[24px]' : ''
                                }`
                              : 'text-brand-primary/70 font-light border-t border-dashed border-brand-primary/10'
                          }`}
                        >
                          <ScoreIcon score={COMPARISON.scores[r][c]} highlight={highlight} />
                          <span>{v}</span>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

// --- 9. Pricing --------------------------------------------------------------

/** 25000 -> "25 000 F" (no-break space so the price never wraps) */
const formatPrice = (n: number) => `${n.toLocaleString('fr-FR').replace(/\s/g, '\u00a0')}\u00a0F`;

const OfferCard: React.FC<{ offer: Offer }> = ({ offer }) => {
  const [variantIndex, setVariantIndex] = useState(0);
  const variant = offer.variants[variantIndex];
  const dark = !!offer.highlight;
  const deposit = variant.price / 2;
  const fullPrice = variant.singlePrice ? variant.singlePrice * 3 : null;
  const saving = fullPrice ? fullPrice - variant.price : null;
  const muted = dark ? 'text-brand-white-warm/50' : 'text-brand-primary/50';

  return (
    <div className="h-full">
      <div
        className={`relative h-full flex flex-col rounded-[32px] p-7 md:p-9 transition-all duration-300 ${
          dark
            ? 'bg-brand-primary text-brand-white-warm shadow-2xl lg:-translate-y-4'
            : 'bg-white border border-dashed border-brand-primary/10 text-brand-primary hover:border-brand-accent/30 hover:shadow-lg'
        }`}
      >
        {offer.badge && (
          <span
            className={`absolute -top-3 left-7 md:left-9 px-4 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.15em] font-bold ${
              dark
                ? 'bg-brand-accent text-brand-white-warm shadow-[0_0_24px_4px_rgba(255,92,26,0.35)]'
                : 'bg-white text-brand-accent border border-brand-accent/40'
            }`}
          >
            {offer.badge}
          </span>
        )}

        <h3 className="text-heading-lg mb-2">{offer.name}</h3>
        <p className={`font-sans font-light text-[14px] leading-relaxed mb-6 ${muted}`}>{offer.tagline}</p>

        {/* Duration switch */}
        <div
          className={`inline-flex self-start p-1 rounded-full mb-6 ${
            dark ? 'bg-brand-white-warm/10' : 'bg-brand-primary/5'
          }`}
        >
          {offer.variants.map((v, i) => {
            const active = i === variantIndex;
            return (
              <button
                key={v.duration}
                type="button"
                onClick={() => setVariantIndex(i)}
                disabled={offer.variants.length === 1}
                className={`relative px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-[0.1em] transition-colors duration-300 ${
                  active
                    ? dark
                      ? 'text-brand-primary'
                      : 'text-brand-white-warm'
                    : dark
                    ? 'text-brand-white-warm/50 hover:text-brand-white-warm'
                    : 'text-brand-primary/50 hover:text-brand-primary'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`duration-${offer.name}`}
                    className={`absolute inset-0 rounded-full ${dark ? 'bg-brand-white-warm' : 'bg-brand-primary'}`}
                    transition={{ duration: 0.35, ease: EASE }}
                  />
                )}
                <span className="relative">{v.duration}</span>
              </button>
            );
          })}
        </div>

        {/* Price */}
        <span className={`font-mono text-[10px] uppercase tracking-[0.15em] ${muted}`}>{PRICING.totalLabel}</span>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mt-2 mb-3">
          <AnimatePresence mode="wait">
            <motion.span
              key={variant.price}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="font-display font-extrabold text-[32px] lg:text-[36px] leading-none tracking-[-0.02em]"
            >
              {formatPrice(variant.price)}
            </motion.span>
          </AnimatePresence>
          {fullPrice && <span className={`font-sans text-[15px] line-through ${muted}`}>{formatPrice(fullPrice)}</span>}
        </div>
        <div className="min-h-[28px] mb-6">
          {saving && (
            <span className="inline-block px-3 py-1 rounded-full bg-brand-accent/15 text-brand-accent font-sans font-semibold text-[12px]">
              {PRICING.savingLabel} {formatPrice(saving)}
            </span>
          )}
        </div>

        <ul className={`space-y-4 mb-8 pt-6 border-t border-dashed ${dark ? 'border-brand-white-warm/15' : 'border-brand-primary/10'}`}>
          {offer.features.map((f) => (
            <li key={f} className="flex items-start gap-3">
              <CheckDot dark={dark} />
              <span className="font-sans text-[15px] leading-relaxed">{f}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto">
          <OrderButton
            label={`${PRICING.depositLabel} ${formatPrice(deposit)}`}
            size="sm"
            className="!py-3"
            variant={dark ? 'accent' : 'primary'}
            fullWidth
            href={whatsappLink(
              `Bonjour CRéiACOM, je souhaite commander : ${offer.name} (${variant.duration}) à ${formatPrice(variant.price)}.`,
            )}
          />
          <p className={`text-center font-sans text-[12px] mt-3 ${muted}`}>
            {PRICING.depositNote} ({formatPrice(variant.price - deposit)})
          </p>
        </div>
      </div>
    </div>
  );
};

const Pricing = () => {
  const [activeId, setActiveId] = useState(PRICING.categories[0].id);
  const category = PRICING.categories.find((c) => c.id === activeId) ?? PRICING.categories[0];
  const threeCols = category.offers.length >= 3;

  return (
    <section id="offres" className="section-padding-fluid bg-[#F7F7F7] scroll-mt-20">
      <div className="container-fluid">
        <SectionHeader label={PRICING.label} title={PRICING.title} intro={PRICING.intro} />

        {/* Category tabs */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex p-1.5 rounded-full bg-white border border-brand-primary/10 shadow-sm mb-6">
            {PRICING.categories.map((c) => {
              const active = c.id === activeId;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveId(c.id)}
                  className={`relative px-5 sm:px-7 py-2.5 rounded-full font-sans font-semibold uppercase tracking-[0.08em] text-[11px] sm:text-[12px] transition-colors duration-300 ${
                    active ? 'text-brand-white-warm' : 'text-brand-primary/50 hover:text-brand-primary'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pricing-tab"
                      className="absolute inset-0 rounded-full bg-brand-primary"
                      transition={{ duration: 0.4, ease: EASE }}
                    />
                  )}
                  <span className="relative">{c.label}</span>
                </button>
              );
            })}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="flex flex-col items-center gap-3"
            >
              <p className="text-brand-primary/60 font-sans font-light text-[15px] leading-relaxed max-w-lg">{category.description}</p>
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-brand-primary/60">
                <Clock className="w-3.5 h-3.5 text-brand-accent" />
                {category.delivery}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: EASE }}
            className={`grid grid-cols-1 gap-8 lg:gap-6 items-stretch ${
              threeCols ? 'lg:grid-cols-3' : 'md:grid-cols-2 max-w-4xl mx-auto'
            }`}
          >
            {category.offers.map((offer) => (
              <OfferCard key={offer.name} offer={offer} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Included in every offer */}
        <Reveal className="mt-14">
          <div className="border border-dashed border-brand-primary/15 rounded-[24px] p-6 md:p-8 bg-white/60">
            <span className="block font-mono text-[10px] uppercase font-bold tracking-[0.2em] text-brand-primary/40 mb-5">
              <span className="text-brand-accent">{'{'}</span> {PRICING.included.title} <span className="text-brand-accent">{'}'}</span>
            </span>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PRICING.included.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckDot />
                  <span className="font-sans text-[14px] leading-relaxed text-brand-primary">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

// --- 10. Testimonials --------------------------------------------------------

const Testimonials = () => (
  <section className="section-padding-fluid bg-white">
    <div className="container-fluid">
      <SectionHeader label={TESTIMONIALS.label} title={TESTIMONIALS.title} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.items.map((t, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <div className="h-full bg-white border-2 border-dashed border-gray-100 rounded-[24px] p-6 flex flex-col gap-5 transition-all duration-300 hover:border-brand-accent/30">
              <Quote className="w-6 h-6 text-brand-accent" />
              <p className="text-brand-primary font-sans font-bold text-[17px] leading-[1.3] tracking-tight flex-1">{t.text}</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-primary text-brand-white-warm font-display font-bold flex items-center justify-center">
                  {t.handle.replace('@', '').charAt(0).toUpperCase()}
                </div>
                <div>
                  <span className="block text-gray-400 font-sans font-medium text-[14px]">{t.handle}</span>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-brand-primary/40">{t.business}</span>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

// --- 11. Guarantees ----------------------------------------------------------

const GUARANTEE_ICONS = { revisions: RefreshCw, payment: Wallet, script: Clapperboard };

const Guarantees = () => (
  <section className="pb-16 lg:pb-24 bg-white">
    <div className="container-fluid">
      <Reveal>
        <div className="bg-[#1A1A1A] rounded-[32px] p-8 md:p-12 shadow-2xl">
          <h2 className="text-heading-lg sm:text-display-sm text-brand-white-warm mb-10 text-center">
            {GUARANTEES.title}
            <span className="text-brand-accent">.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0">
            {GUARANTEES.items.map((g, i) => {
              const Icon = GUARANTEE_ICONS[g.icon];
              return (
                <div
                  key={g.title}
                  className={`flex flex-col items-center text-center md:px-8 ${i > 0 ? 'md:border-l md:border-dashed md:border-brand-white-warm/15' : ''}`}
                >
                  <div className="w-12 h-12 rounded-full bg-brand-accent text-brand-white-warm flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-sans font-semibold text-[16px] text-brand-white-warm mb-2">{g.title}</h3>
                  <p className="text-brand-white-warm/60 font-sans font-light text-[14px] leading-relaxed">{g.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

// --- 12. FAQ -----------------------------------------------------------------

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-padding-fluid bg-[#F7F7F7]">
      <div className="container-fluid">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-start">
          <div className="flex flex-col lg:sticky lg:top-32 lg:col-span-5">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
              <span className="font-mono text-[10px] uppercase font-bold text-brand-primary/40 tracking-[0.2em]">{FAQ.label}</span>
            </div>
            <Title className="mb-6">{FAQ.title}</Title>
            <p className="text-brand-primary/50 text-[16px] leading-relaxed max-w-sm mb-8">{FAQ.intro}</p>
            <div>
              <OrderButton variant="primary" size="sm" label="Poser une question" href={whatsappLink('Bonjour CRéiACOM, j’ai une question sur la vidéo Pro IA.')} />
            </div>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-7">
            {FAQ.items.map((item, index) => (
              <FAQItem
                key={index}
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

// --- 13. Final CTA -----------------------------------------------------------

const FinalCTA = () => (
  <section className="relative bg-brand-primary overflow-hidden py-24 lg:py-32 border-b border-brand-white-warm/5">
    <Halo />
    <div className="container-custom relative z-10 flex flex-col items-center text-center">
      <Reveal className="flex flex-col items-center w-full">
        <BraceLabel text="Prêt ?" dark />
        <h2 className="text-display-lg text-brand-white-warm max-w-4xl mb-6 break-words w-full">
          {FINAL_CTA.title}
          <span className="text-brand-accent">.</span>
        </h2>
        <p className="text-brand-white-warm/70 font-sans font-light text-[16px] md:text-[18px] leading-relaxed max-w-xl mb-10">
          {FINAL_CTA.text}
        </p>
        <OrderButton size="lg" label={FINAL_CTA.cta} />
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 mt-10">
          {HERO.reassurance.map((r) => (
            <li key={r} className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-brand-white-warm/60">
              <Check className="w-3.5 h-3.5 text-brand-accent stroke-[3]" />
              {r}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
);

// --- Page --------------------------------------------------------------------

export default function VideoIAPage() {
  const [playing, setPlaying] = useState<VideoItem | null>(null);

  return (
    <div className="selection:bg-brand-accent selection:text-brand-white-warm font-sans bg-brand-primary pb-24 lg:pb-0">
      <Header />
      <Hero onPlay={setPlaying} />
      <CompanyWorkBand />
      <Problem />
      <Solution />
      <Demos onPlay={setPlaying} />
      <Usage />
      <Steps />
      <Comparison />
      <Pricing />
      <Testimonials />
      <Guarantees />
      <FAQSection />
      <FinalCTA />
      <Footer />
      <MobileStickyCTA />
      <VideoModal item={playing} onClose={() => setPlaying(null)} />
    </div>
  );
}
