import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, Calendar } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { experiences } from '../data/experience';
import { Badge } from '../components/ui/Badge';

const typeConfig = {
  work: { icon: Briefcase, color: 'text-cyan-400', bg: 'bg-cyan-400/15', border: 'border-cyan-400/30', dot: 'bg-cyan-400', label: 'Full-time' },
  internship: { icon: Briefcase, color: 'text-emerald-400', bg: 'bg-emerald-400/15', border: 'border-emerald-400/30', dot: 'bg-emerald-400', label: 'Internship' },
  education: { icon: GraduationCap, color: 'text-purple-400', bg: 'bg-purple-400/15', border: 'border-purple-400/30', dot: 'bg-purple-400', label: 'Education' },
};

export const Experience = () => {
  const { ref, isInView } = useScrollAnimation(0.1);

  return (
    <section id="experience" className="py-28 bg-navy-950 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 w-80 h-80 rounded-full bg-emerald-400/3 blur-[120px]" />

      <div ref={ref} className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-mono text-cyan-400 text-sm tracking-widest mb-3">Experience</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
            Work &{' '}
            <span className="text-cyan-400">Education</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/30 via-white/10 to-transparent" />

          <div className="space-y-10">
            {experiences.map((exp, idx) => {
              const conf = typeConfig[exp.type];
              const Icon = conf.icon;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: idx * 0.15, duration: 0.6 }}
                  className="relative pl-16 md:pl-20"
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-3 md:left-5 top-5 w-6 h-6 rounded-full ${conf.bg} border ${conf.border} flex items-center justify-center`}>
                    <div className={`w-2 h-2 rounded-full ${conf.dot}`} />
                  </div>

                  {/* Card */}
                  <div className="group p-6 rounded-2xl bg-navy-800/60 border border-white/8 hover:border-white/15 transition-all duration-300">
                    {/* Top row */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Icon size={16} className={conf.color} />
                          <h3 className="font-display text-lg font-bold text-white">{exp.role}</h3>
                        </div>
                        <p className={`font-display text-base font-semibold ${conf.color}`}>
                          {exp.company}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono ${conf.bg} border ${conf.border} ${conf.color}`}>
                          <Calendar size={11} /> {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1 text-gray-500 text-xs font-mono">
                          <MapPin size={11} /> {exp.location}
                        </span>
                      </div>
                    </div>

                    {/* Responsibilities */}
                    <ul className="space-y-2 mb-5">
                      {exp.responsibilities.map((r, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-gray-400 text-sm font-body">
                          <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${conf.dot} flex-shrink-0`} />
                          {r}
                        </li>
                      ))}
                    </ul>

                    {/* Tech stack */}
                    {exp.techStack && (
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                        {exp.techStack.map((tech) => (
                          <Badge
                            key={tech}
                            label={tech}
                            color={exp.type === 'work' ? 'cyan' : exp.type === 'internship' ? 'emerald' : 'default'}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
