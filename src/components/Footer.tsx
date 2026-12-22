import { PHONE_DISPLAY, PHONE_LINK, PROJECT_LINK, VIDEO_PAGE } from '../shared/site';

// Shared footer (homepage and Vidéo Pro IA page).
// Social icons, the e-mail address and the legal links come back once
// CRéiACOM provides real destinations for them.

const NAV_LINKS = [
  { label: 'Accueil', href: '/' },
  { label: 'Vidéo publicitaire', href: VIDEO_PAGE },
  { label: 'Services', href: '/#services' },
  { label: 'Réalisations', href: '/#realisations' },
  { label: 'FAQ', href: '/#faq' },
];

const FooterLabel = ({ children }: { children: string }) => (
  <span className="block font-mono text-[13px] text-brand-text-secondary uppercase tracking-widest mb-6">{children}</span>
);

export const Footer = () => (
  <footer className="bg-brand-primary pt-16 pb-8 overflow-hidden">
    {/* ZONE 1 — Main footer content area */}
    <div className="container-custom pb-14">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-10 lg:gap-x-0">
        {/* Column 1 — Brand */}
        <div className="lg:col-span-5 flex flex-col">
          <a href="/" className="font-display font-bold text-[28px] tracking-[0.08em] text-brand-white-warm mb-6 w-fit">
            CR{'{'}<span className="text-brand-accent lowercase">éi</span>{'}'}ACOM
          </a>
          <p className="text-brand-text-secondary text-[16px] leading-relaxed font-sans font-light max-w-md">
            Élever les marques par un design audacieux. Studio spécialisé en identité visuelle et en contenu digital.
          </p>
        </div>

        {/* Column 2 — Navigation */}
        <div className="lg:col-span-2 flex flex-col lg:items-center">
          <div className="flex flex-col">
            <FooterLabel>Navigation</FooterLabel>
            <nav className="flex flex-col gap-4" aria-label="Pied de page">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-brand-white-warm/80 hover:text-brand-accent transition-colors font-sans text-[16px] w-fit"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PROJECT_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-accent hover:text-brand-white-warm transition-colors font-sans text-[16px] w-fit"
              >
                Contact
              </a>
            </nav>
          </div>
        </div>

        {/* Column 3 — Contact */}
        <div className="lg:col-span-5 flex flex-col items-start lg:items-end text-left lg:text-right">
          <span className="block font-mono text-[13px] text-brand-accent uppercase tracking-widest mb-8">
            — Travaillons ensemble
          </span>

          <a
            href={PROJECT_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[clamp(1.5rem,4vw,2.2rem)] lg:text-[clamp(1.8rem,3vw,2.6rem)] lg:tracking-[0.01em] font-display font-bold text-brand-white-warm hover:text-brand-accent transition-colors duration-500 break-words mb-8 leading-tight block w-full"
          >
            Écrivez-nous sur WhatsApp
          </a>

          <div className="w-full h-px bg-brand-white-warm/10 mb-12" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-0 w-full">
            <div className="lg:pr-8">
              <FooterLabel>Notre studio</FooterLabel>
              <p className="text-brand-white-warm/80 text-[16px] leading-relaxed font-sans">Abomey-Calavi, Bénin</p>
            </div>

            <div>
              <FooterLabel>Contact</FooterLabel>
              <a
                href={PHONE_LINK}
                className="text-brand-white-warm/80 hover:text-brand-accent transition-colors text-[16px] font-sans whitespace-nowrap"
              >
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* ZONE 2 — Large display text band: the footer slogan */}
    <div className="w-full select-none pointer-events-none overflow-hidden py-12 border-t border-brand-white-warm/5" aria-hidden>
      <div className="container-custom">
        <p className="text-[clamp(1.5rem,3.4vw,3.5rem)] font-display font-black text-brand-white-warm leading-tight tracking-tighter text-center">
          Élever les marques par un <span className="text-brand-accent">design audacieux</span>
        </p>
      </div>
    </div>

    {/* ZONE 3 — Bottom bar */}
    <div className="container-custom pt-8 border-t border-brand-white-warm/5">
      <p className="text-brand-text-secondary font-mono text-[13px] tracking-wide text-center">
        © 2026 CRéiACOM. Tous droits réservés.
      </p>
    </div>
  </footer>
);
