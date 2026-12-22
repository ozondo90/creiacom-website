import { motion } from 'motion/react';
import { Plus } from 'lucide-react';

export const CompanyWorkBand = () => {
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
