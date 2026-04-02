import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { skillCategories } from '../data/skills';

const colorClasses: Record<string, { bg: string; border: string; text: string; bar: string }> = {
  cyan:    { bg: 'bg-cyan-400/10',    border: 'border-cyan-400/25',    text: 'text-cyan-300',    bar: 'bg-cyan-400' },
  emerald: { bg: 'bg-emerald-400/10', border: 'border-emerald-400/25', text: 'text-emerald-300', bar: 'bg-emerald-400' },
  purple:  { bg: 'bg-purple-400/10',  border: 'border-purple-400/25',  text: 'text-purple-300',  bar: 'bg-purple-400' },
  orange:  { bg: 'bg-orange-400/10',  border: 'border-orange-400/25',  text: 'text-orange-300',  bar: 'bg-orange-400' },
  pink:    { bg: 'bg-pink-400/10',    border: 'border-pink-400/25',    text: 'text-pink-300',    bar: 'bg-pink-400' },
};

export const Skills = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="skills" className="py-28 bg-navy-900 relative overflow-hidden">
      <div className="absolute left-0 bottom-0 w-96 h-96 rounded-full bg-cyan-400/3 blur-[120px]" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-mono text-cyan-400 text-sm tracking-widest mb-3">Skills</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
            Tech Stack &{' '}
            <span className="text-cyan-400">Expertise</span>
          </h2>
          <p className="mt-4 text-gray-400 font-body max-w-xl">
            A curated set of technologies I work with daily — from backend frameworks to database
            optimization and third-party integrations.
          </p>
        </motion.div>

        {/* Categories grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {skillCategories.map((cat, catIdx) => {
            const c = colorClasses[cat.color] || colorClasses.cyan;
            return (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: catIdx * 0.1, duration: 0.6 }}
                className="p-6 rounded-2xl bg-navy-800/60 border border-white/8 hover:border-white/15 transition-all duration-300"
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-5">
                  <span className={`p-2 rounded-lg ${c.bg} border ${c.border} text-lg`}>
                    {cat.icon}
                  </span>
                  <h3 className="font-display font-bold text-white text-lg">{cat.category}</h3>
                </div>

                {/* Skills list with bars */}
                <div className="space-y-4">
                  {cat.skills.map((skill, skillIdx) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className={`font-mono text-sm ${c.text}`}>{skill.name}</span>
                        <span className="font-mono text-xs text-gray-600">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-navy-950/80 overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${c.bar}`}
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{
                            delay: catIdx * 0.1 + skillIdx * 0.06 + 0.3,
                            duration: 0.8,
                            ease: 'easeOut',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* All tech tags floating */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-16"
        >
          <p className="font-mono text-xs text-gray-600 uppercase tracking-widest mb-6 text-center">
            Also worked with
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              'Nodemailer','Postman', 'Git',
              'REST API', 'Stripe', 'Shopify API', 'Next.js',
              'HTML', 'CSS','Bootstrap'
            ].map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + i * 0.03 }}
                whileHover={{ y: -3, scale: 1.06 }}
                className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-400 text-xs font-mono hover:border-cyan-400/30 hover:text-cyan-400 transition-all cursor-default"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
