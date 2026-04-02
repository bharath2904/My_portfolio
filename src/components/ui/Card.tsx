import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export const Card = ({ children, className, hover = true, glow = false }: CardProps) => {
  return (
    <motion.div
      className={cn(
        'relative rounded-2xl border border-white/8 bg-navy-800/60 backdrop-blur-sm overflow-hidden',
        hover && 'transition-all duration-300 hover:border-cyan-400/30',
        glow && 'hover:shadow-xl hover:shadow-cyan-400/10',
        className
      )}
      whileHover={hover ? { y: -4 } : undefined}
    >
      {/* Subtle top gradient line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      {children}
    </motion.div>
  );
};
