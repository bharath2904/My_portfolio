import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ChevronDown, Terminal, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { scrollToSection } from '../utils/helpers';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy-950"
    >
      {/* Animated grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />

      {/* Radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-cyan-400/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-emerald-400/4 blur-[100px] pointer-events-none" />

      {/* Floating code snippets */}
      <motion.div
        className="absolute top-24 right-12 hidden xl:block font-mono text-xs text-cyan-400/20 select-none"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <pre>{`const api = express();
api.get('/health', 
  (req, res) => 
  res.json({ ok: true }));`}</pre>
      </motion.div>

      <motion.div
        className="absolute bottom-40 left-10 hidden xl:block font-mono text-xs text-emerald-400/20 select-none"
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <pre>{`db.collection.aggregate([
  { $match: { active: true } },
  { $group: { _id: "$type" } }
])`}</pre>
      </motion.div>

      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-6 text-center"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Status badge */}
        <motion.div variants={item} className="flex justify-center mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for opportunities
          </span>
        </motion.div>

        {/* Greeting */}
        <motion.p variants={item} className="font-mono text-cyan-400 text-base mb-4 tracking-widest">
          Hello, I'm
        </motion.p>

        {/* Name */}
        <motion.h1
          variants={item}
          className="font-display text-6xl md:text-8xl font-extrabold text-white mb-4 leading-none tracking-tight"
        >
          Bharathwaj
          <span className="text-cyan-400">.</span>
        </motion.h1>

        {/* Role with typing-style decoration */}
        <motion.div variants={item} className="flex items-center justify-center gap-3 mb-6">
          <Terminal size={20} className="text-cyan-400" />
          <span className="font-display text-xl md:text-2xl font-semibold text-gray-300">
            Backend Developer
          </span>
          <span className="w-0.5 h-6 bg-cyan-400 animate-pulse" />
        </motion.div>

        {/* Summary */}
        <motion.p
          variants={item}
          className="font-body text-gray-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          1 year building{' '}
          <span className="text-cyan-400 font-medium">scalable REST APIs</span>,{' '}
          database workflows, and automation tools.
          Proficient in{' '}
          <span className="text-cyan-400 font-medium">Python & Node.js</span>,{' '}
          focused on clean, performance-optimized code.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button
            variant="primary"
            size="lg"
            onClick={() => scrollToSection('projects')}
          >
            View My Work <ArrowRight size={16} />
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => scrollToSection('contact')}
          >
            Get In Touch
          </Button>
        </motion.div>

        {/* Social links */}
        <motion.div variants={item} className="flex items-center justify-center gap-6">
          {[
            { icon: Github, href: 'https://github.com/bharath2904/', label: 'GitHub' },
            { icon: Linkedin, href: 'https://www.linkedin.com/in/bharathwaj18', label: 'LinkedIn' },
            { icon: Mail, href: 'mailto:bharathwaj2904@gmail.com', label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-white/10 text-gray-400 hover:text-cyan-400 hover:border-cyan-400/30 hover:bg-cyan-400/5 transition-all duration-200"
              whileHover={{ y: -3, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label={label}
            >
              <Icon size={20} />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollToSection('about')}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 hover:text-cyan-400 transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        aria-label="Scroll down"
      >
        <span className="text-xs font-mono tracking-widest">SCROLL</span>
        <ChevronDown size={18} />
      </motion.button>
    </section>
  );
};
