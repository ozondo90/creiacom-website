import { motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { CLIENTS, type Stat } from '../shared/site';

/**
 * "Ils nous ont confié leur image": scrolling client names, then the figures.
 * The second copy of the band only exists for the loop effect, so it is
 * hidden from screen readers.
 */
export const CompanyWorkBand = ({ stats }: { stats: Stat[] }) => (
  <section aria-labelledby="clients-title" className="bg-[#F7F7F7] border-y border-[#E8E8E8] relative z-30">
    <div className="container-custom pt-10 pb-6">
      <h2 id="clients-title" className="font-mono text-[13px] uppercase tracking-[0.15em] font-bold text-brand-primary/70 text-center">
        Ils nous ont confié leur image
      </h2>
    </div>

    <div className="w-full h-[56px] flex items-center relative overflow-hidden">
      {/* Edge fading overlays, aligned with the container */}
      <div className="absolute left-0 top-0 bottom-0 w-[calc(max(2rem,(100vw-1280px)/2+2rem))] bg-gradient-to-r from-[#F7F7F7] via-[#F7F7F7]/50 to-transparent z-10 pointer-events-none opacity-60" />
      <div className="absolute right-0 top-0 bottom-0 w-[calc(max(2rem,(100vw-1280px)/2+2rem))] bg-gradient-to-l from-[#F7F7F7] via-[#F7F7F7]/50 to-transparent z-10 pointer-events-none opacity-60" />

      <motion.div
        className="flex whitespace-nowrap items-center"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
      >
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex items-center gap-4 px-2">
            {CLIENTS.map((client) => (
              <li
                key={client}
                className="flex items-center bg-white border border-[#EDEDED] rounded-full px-4 py-1.5 shrink-0"
              >
                <Plus className="w-2.5 h-2.5 text-brand-accent mr-2 stroke-[3]" aria-hidden />
                <span className="font-sans text-[14px] font-normal tracking-[0.02em] text-[#444444]">{client}</span>
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>

    <div className="container-custom pt-8 pb-12">
      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0">
        {stats.map((s, i) => (
          <li
            key={s.value}
            className={`flex flex-col items-center text-center sm:px-6 ${
              i > 0 ? 'sm:border-l sm:border-dashed sm:border-brand-primary/15' : ''
            }`}
          >
            <p className="font-display font-extrabold text-[36px] lg:text-[48px] leading-none tracking-[-0.02em] text-brand-primary mb-2">
              {s.value}
            </p>
            <p className="font-sans text-[15px] leading-snug text-brand-primary/70 max-w-[260px]">{s.label}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
