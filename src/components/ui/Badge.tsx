import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';

interface BadgeProps {
  label: string;
  color?: 'cyan' | 'emerald' | 'purple' | 'orange' | 'pink' | 'default';
  animated?: boolean;
  className?: string;
}

const colorMap = {
  cyan: 'bg-cyan-400/10 text-cyan-300 border-cyan-400/30 hover:bg-cyan-400/20',
  emerald: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/30 hover:bg-emerald-400/20',
  purple: 'bg-purple-400/10 text-purple-300 border-purple-400/30 hover:bg-purple-400/20',
  orange: 'bg-orange-400/10 text-orange-300 border-orange-400/30 hover:bg-orange-400/20',
  pink: 'bg-pink-400/10 text-pink-300 border-pink-400/30 hover:bg-pink-400/20',
  default: 'bg-white/5 text-gray-300 border-white/10 hover:bg-white/10',
};

export const Badge = ({ label, color = 'default', animated = false, className }: BadgeProps) => {
  const classes = cn(
    'inline-flex items-center px-3 py-1 rounded-full text-xs font-mono border transition-all duration-200',
    colorMap[color],
    className
  );

  if (animated) {
    return (
      <motion.span
        className={classes}
        whileHover={{ scale: 1.05, y: -2 }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        {label}
      </motion.span>
    );
  }

  return <span className={classes}>{label}</span>;
};
