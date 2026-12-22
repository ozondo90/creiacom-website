import { EMAIL, PHONE_DISPLAY, PHONE_LINK, PROJECT_LINK } from '../shared/contact';

// Shared footer (homepage and Vidéo Pro IA page), texts from the
// "Pied de page" block of the cahier Vidéo Pro IA.
// The social links and the legal pages come back once
// CRéiACOM provides real destinations for them (cahier vidéo, « Liens vides »).

const FooterLabel = ({ children }: { children: string }) => (
  <span className="block font-mono text-[10px] text-brand-text-secondary/60 uppercase tracking-widest">{children}</span>
);

const NAV_LINKS = [
  { label: 'À propos', href: '/#a-propos' },
  { label: 'Services', href: '/#services' },
  { label: 'Réalisations', href: '/#realisations' },
  { label: 'Processus', href: '/#processus' },
  { label: 'FAQ', href: '/#faq' },
];

export const Footer = () => (
  <footer className="bg-brand-primary pt-16 pb-8 overflow-hidden">
    {/* ZONE 1 — Main footer content area */}
    <div className="container-custom pb-14">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-10 lg:gap-x-0">
        {/* Column 1 — Brand (Left Aligned) */}
        <div className="lg:col-span-5 flex flex-col">
          <a href="/" className="font-display font-bold text-[28px] tracking-[0.08em] text-brand-white-warm mb-6">
            CR{'{'}<span className="text-brand-accent lowercase">éi</span>{'}'}ACOM
          </a>
          <p className="text-brand-text-secondary text-sm leading-relaxed font-sans font-light max-w-md">
            Élever les marques par un design audacieux. Studio spécialisé en identité visuelle et en contenu digital.
          </p>

        </div>

        {/* Column 2 — Navigation (Narrow / Middle) */}
        <div className="lg:col-span-2 flex flex-col lg:items-center">
          <div className="flex flex-col">
            <div className="mb-8">
              <FooterLabel>Navigation</FooterLabel>
            </div>
            <nav className="flex flex-col gap-4">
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
                className="text-brand-white-warm/80 hover:text-brand-accent transition-colors font-sans text-[16px] w-fit"
              >
                Contact
              </a>
              <a
                href="/video-ia/"
                className="text-brand-accent hover:text-brand-white-warm transition-colors font-sans text-[16px] w-fit"
              >
                Vidéo publicitaire
              </a>
            </nav>
          </div>
        </div>

        {/* Column 3 — Contact/CTA (Right Aligned to container) */}
        <div className="lg:col-span-5 flex flex-col items-start lg:items-end text-left lg:text-right">
          <span className="block font-mono text-[10px] text-brand-accent uppercase tracking-widest mb-8">
            — Travaillons ensemble
          </span>

          <a
            href={PHONE_LINK}
            className="text-[clamp(1.25rem,3.5vw,2.2rem)] lg:text-[clamp(1.8rem,3vw,2.6rem)] lg:tracking-[0.01em] font-display font-bold text-brand-white-warm hover:text-brand-accent transition-colors duration-500 break-words mb-8 leading-tight block w-full"
          >
            {PHONE_DISPLAY}
          </a>

          {/* Business Rule / Separator */}
          <div className="w-full h-px bg-brand-white-warm/10 mb-12"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-0 w-full">
            <div className="space-y-4 lg:pr-8">
              <FooterLabel>Notre studio</FooterLabel>
              <p className="text-brand-white-warm/80 text-[13px] leading-relaxed font-sans">Abomey-Calavi, Bénin</p>
            </div>

            <div className="space-y-4">
              <FooterLabel>Contact</FooterLabel>
              <div className="text-brand-white-warm/80 text-[13px] space-y-1 font-sans">
                <p>
                  <span className="text-brand-text-secondary/40 mr-1">Téléphone / WhatsApp :</span>
                  <a href={PHONE_LINK} className="hover:text-brand-accent transition-colors whitespace-nowrap">
                    {PHONE_DISPLAY}
                  </a>
                </p>
                <p>
                  <span className="text-brand-text-secondary/40 mr-1">E-mail :</span>
                  <a href={`mailto:${EMAIL}`} className="hover:text-brand-accent transition-colors whitespace-nowrap">
                    {EMAIL}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* ZONE 2 — Large display text band: the footer slogan */}
    <div className="w-full select-none pointer-events-none overflow-hidden py-12 border-t border-brand-white-warm/5" aria-hidden>
      <div className="container-custom">
        <p className="text-[clamp(1.4rem,3.2vw,3.4rem)] font-display font-black text-brand-white-warm leading-tight tracking-tighter text-center">
          Élever les marques par un <span className="text-brand-accent">design audacieux</span>
        </p>
      </div>
    </div>

    {/* ZONE 3 — Bottom bar */}
    <div className="container-custom pt-8 border-t border-brand-white-warm/5">
      <div className="flex justify-center">
        <p className="text-brand-text-secondary/40 font-mono text-[10px] tracking-widest font-medium order-2 md:order-2">
          © 2026 CRéiACOM. Tous droits réservés.
        </p>
      </div>
    </div>
  </footer>
);
