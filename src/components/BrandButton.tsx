import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export const BrandButton = ({ 
  label, 
  variant = 'primary', 
  size = 'sm',
  className = "",
  iconClassName = "",
  iconInnerClassName = "",
  href = "#",
  onClick,
  icon: Icon = ArrowRight,
  fullWidth = false,
  external = false,
  readable = false
}: {
  label: string; 
  variant?: 'primary' | 'accent' | 'white'; 
  /** fluid: small on phones, medium on tablets, large on desktop. */
  size?: 'sm' | 'md' | 'lg' | 'fluid';
  className?: string;
  iconClassName?: string;
  iconInnerClassName?: string;
  href?: string;
  onClick?: () => void;
  icon?: any;
  fullWidth?: boolean;
  /** Open in a new tab (e.g. WhatsApp links) */
  external?: boolean;
  /** Sales page (cahier vidéo, section 7): 13 px minimum, may wrap on phones. */
  readable?: boolean;
}) => {
  const isPrimary = variant === 'primary';
  const isAccent = variant === 'accent';
  const isWhite = variant === 'white';
  
  const isSmall = size === 'sm';
  const isMedium = size === 'md';
  const isLarge = size === 'lg';
  const isFluid = size === 'fluid';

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
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      onClick={onClick}
      className={`
        relative ${fullWidth ? 'flex w-full justify-between items-center' : 'inline-flex items-center'} shadow-xl
        ${isFluid ? 'gap-2.5 md:gap-4 lg:gap-5 px-4 md:px-6 lg:px-7 py-2.5 md:py-3 lg:py-4' : isSmall ? 'gap-2 sm:gap-3 px-4 sm:px-5 py-2' : isMedium ? 'gap-3 sm:gap-4 px-5 sm:px-6 py-3' : 'gap-4 sm:gap-5 px-6 sm:px-7 py-4'}
        ${readable
          ? (isLarge ? 'text-[13px] sm:text-[14px]' : 'text-[13px]')
          : (isFluid ? 'text-[11px] md:text-[12px] lg:text-[13px]' : isSmall ? 'text-[10px] sm:text-[11px]' : isMedium ? 'text-[11px] sm:text-[12px]' : 'text-[12px] sm:text-[13px]')}
        rounded-full font-sans font-bold uppercase ${readable ? 'tracking-[0.08em]' : 'tracking-[0.1em]'} text-left leading-tight whitespace-normal sm:whitespace-nowrap max-w-full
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
        ${isFluid ? 'w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10' : isSmall ? 'w-5 h-5 sm:w-6 sm:h-6' : isMedium ? 'w-8 h-8 sm:w-9 sm:h-9' : 'w-9 h-9 sm:w-10 sm:h-10'}
        ${iconCircleClass}
        ${iconClassName}
      `}>
        <Icon className={`
          transition-colors duration-500
          ${isFluid ? 'w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5' : isSmall ? 'w-3 h-3 sm:w-3.5 sm:h-3.5' : isMedium ? 'w-3.5 h-3.5 sm:w-4 sm:h-4' : isLarge ? 'w-4 h-4 sm:w-5 sm:h-5' : 'w-3.5 h-3.5 sm:w-4 sm:h-4'}
          ${iconInnerClassName}
        `} />
      </div>
    </motion.a>
  );
};
