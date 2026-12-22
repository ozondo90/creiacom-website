import { motion } from 'motion/react';
import { Plus } from 'lucide-react';

// Shared by the homepage and the sales page. Client list supplied by
// CRéiACOM on 22/12/2026. Always write "Resto Bar Chez Grand P" in full.
const COMPANIES = [
  "Pharma5",
  "Sicma & Associé",
  "Klean Max",
  "Complexe scolaire Samuel et Timothée du Gabon",
  "SMS Consulting Gabon",
  "Lyls Global Management Gabon",
  "BecomePro",
  "Resto Bar Chez Grand P",
  "Bar Resto Sodok",
  "Tokannu",
  "LB Cosmetic",
  "Axe one",
  "Centre de Formation La Douceur de l’Eternel",
  "Faoinov",
  "Boulangerie Saint-Luc",
  "Centre Azonmagnon-Azontchekogbo",
  "DBT Eco",
  "Cedimex",
  "Confort du millénaire",
  "Base Atofos Bénin",
  "TTS"
];

export interface BandStat {
  value: string;
  label: string;
}

/** Client band "Ils nous ont confié leur image", with optional figures underneath. */
export const CompanyWorkBand = ({ stats }: { stats?: BandStat[] }) => {
  return (
    <section className="bg-[#F7F7F7] border-y border-[#E8E8E8] relative z-30 shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
      <h2 className="pt-8 pb-4 text-center font-mono text-[12px] uppercase tracking-[0.15em] font-bold text-brand-primary/60">
        Ils nous ont confié leur image
      </h2>

      <div className="w-full h-[52px] flex items-center relative overflow-hidden">
        {/* Edge Fading Overlays - Aligned with Container */}
        <div className="absolute left-0 top-0 bottom-0 w-[calc(max(2rem,(100vw-1280px)/2+2rem))] bg-gradient-to-r from-[#F7F7F7] via-[#F7F7F7]/50 to-transparent z-10 pointer-events-none opacity-60" />
        <div className="absolute right-0 top-0 bottom-0 w-[calc(max(2rem,(100vw-1280px)/2+2rem))] bg-gradient-to-l from-[#F7F7F7] via-[#F7F7F7]/50 to-transparent z-10 pointer-events-none opacity-60" />

        <motion.div
          className="flex whitespace-nowrap items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 85, repeat: Infinity, ease: "linear" }}
        >
          {[...Array(2)].map((_, i) => (
            // The second copy only exists for the loop effect: hidden from screen readers.
            <div key={i} className="flex items-center gap-4 px-2" aria-hidden={i === 1 ? true : undefined}>
              {COMPANIES.map((company, idx) => (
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

      {stats && stats.length > 0 ? (
        <div className="container-custom pt-8 pb-10">
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0">
            {stats.map((s, i) => (
              <li
                key={s.value}
                className={`flex flex-col items-center text-center sm:px-6 ${i > 0 ? 'sm:border-l sm:border-dashed sm:border-brand-primary/15' : ''}`}
              >
                <span className="font-display font-extrabold text-[36px] lg:text-[48px] leading-none tracking-[-0.02em] text-brand-primary mb-2">
                  {s.value}
                </span>
                <span className="font-sans text-[15px] leading-snug text-brand-primary/60 max-w-[260px]">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="pb-4" />
      )}
    </section>
  );
};
