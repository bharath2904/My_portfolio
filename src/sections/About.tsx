import { motion } from 'framer-motion';
import { MapPin, Code2, Database, Zap, Award } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const stats = [
  { label: 'Years Experience', value: '1+' },
  { label: 'Projects Built', value: '7+' },
  { label: 'Tech Stack', value: '15+' },
  { label: 'APIs Shipped', value: '20+' },
];

const traits = [
  { icon: Code2, label: 'Clean Code', desc: 'Readable, maintainable, and well-documented.' },
  { icon: Database, label: 'DB Optimization', desc: 'Query tuning for MongoDB & MySQL.' },
  { icon: Zap, label: 'Performance First', desc: 'Fast APIs with low latency.' },
  { icon: Award, label: 'Always Learning', desc: 'Constantly exploring new tools.' },
];

export const About = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="about" className="py-28 bg-navy-950 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-72 h-72 rounded-full bg-cyan-400/3 blur-[100px]" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-mono text-cyan-400 text-sm tracking-widest mb-3">About Me</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
            The Developer Behind
            <br />
            <span className="text-cyan-400">the Code</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="space-y-5 text-gray-400 font-body leading-relaxed">
              <p>
                I'm <span className="text-white font-semibold">Bharathwaj R</span>, a Backend Developer
                based in{' '}
                <span className="inline-flex items-center gap-1 text-cyan-400">
                  <MapPin size={14} /> Chennai, India
                </span>
                . With over a year of professional experience at{' '}
                <span className="text-white">HighOnSwift</span>, I specialize in building robust, 
                scalable backend systems that power real products.
              </p>
              <p>
                My core stack revolves around <span className="text-cyan-400">Node.js</span> and{' '}
                <span className="text-cyan-400">Python</span> — I've shipped APIs for visitor management
                systems, automated customer review workflows, hospital food ordering platforms, and
                Shopify-integrated itinerary services.
              </p>
              <p>
                I'm equally comfortable writing{' '}
                <span className="text-cyan-400">Python web scrapers</span> with BeautifulSoup/Selenium,
                integrating <span className="text-cyan-400">Stripe payments</span>, or optimizing complex
                MongoDB aggregation pipelines for dashboard analytics.
              </p>
              <p>
                Outside of code, I sharpen my SQL skills on HackerRank and continuously expand my tech
                toolkit. I believe great backend engineering is invisible — it just works, fast and reliably.
              </p>
            </div>

            {/* Certifications */}
            <div className="mt-8 p-5 rounded-xl bg-navy-800/60 border border-white/8">
              <p className="font-display text-sm font-semibold text-white mb-3 uppercase tracking-wider">
                Certifications
              </p>
              <ul className="space-y-2">
                {['The Complete SQL Bootcamp – Udemy', 'SQL Basics – HackerRank', 'SQL Intermediate – HackerRank'].map((cert) => (
                  <li key={cert} className="flex items-center gap-2 text-gray-400 text-sm font-body">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right: Stats + Traits */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="p-5 rounded-xl bg-navy-800/60 border border-white/8 text-center hover:border-cyan-400/30 transition-colors"
                >
                  <p className="font-display text-3xl font-extrabold text-cyan-400 mb-1">{s.value}</p>
                  <p className="text-gray-500 text-xs font-mono uppercase tracking-wide">{s.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Traits */}
            <div className="space-y-3">
              {traits.map((t, i) => (
                <motion.div
                  key={t.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-navy-800/40 border border-white/5 hover:border-cyan-400/20 transition-colors"
                >
                  <div className="p-2 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex-shrink-0">
                    <t.icon size={16} className="text-cyan-400" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold text-white mb-0.5">{t.label}</p>
                    <p className="text-gray-500 text-xs font-body">{t.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
