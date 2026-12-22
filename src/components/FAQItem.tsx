import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface FAQItemProps {
  item: { question: string; answer: React.ReactNode };
  isOpen: boolean;
  onToggle: () => void;
  /** Sales page (cahier vidéo, section 7): 16 px answers, darker text. */
  readable?: boolean;
}

export const FAQItem: React.FC<FAQItemProps> = ({ 
  item, 
  isOpen, 
  onToggle,
  readable = false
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
            <div className={`p-6 sm:px-8 pt-0 pb-8 font-sans font-light leading-relaxed ${readable ? 'text-brand-primary/75 text-[16px]' : 'text-brand-primary/60 text-[14px]'}`}>
              {item.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
