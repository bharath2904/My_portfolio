import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Star } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { projects } from '../data/projects';
import { Badge } from '../components/ui/Badge';

export const Projects = () => {
  const { ref, isInView } = useScrollAnimation(0.05);
  const [showAll, setShowAll] = useState(false);

  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const displayed = showAll ? projects : featured;

  return (
    <section id="projects" className="py-28 bg-navy-900 relative overflow-hidden">
      <div className="absolute left-1/2 top-0 w-96 h-96 rounded-full bg-cyan-400/3 blur-[120px]" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-mono text-cyan-400 text-sm tracking-widest mb-3">Projects</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
            Things I've{' '}
            <span className="text-cyan-400">Built</span>
          </h2>
          <p className="mt-4 text-gray-400 font-body max-w-xl">
            Real-world systems and tools built in production and personal contexts.
          </p>
        </motion.div>

        {/* Featured projects — large cards */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className="group relative p-6 rounded-2xl bg-navy-800/60 border border-white/8 hover:border-cyan-400/30 hover:shadow-xl hover:shadow-cyan-400/5 transition-all duration-300 flex flex-col"
            >
              {/* Glow line on hover */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl" />

              {/* Featured badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1 text-xs font-mono text-cyan-400/60 uppercase tracking-widest">
                  <Star size={10} fill="currentColor" /> Featured
                </span>
                <span className="text-xs font-mono text-gray-600">{project.year}</span>
              </div>

              {/* Title & description */}
              <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm font-body leading-relaxed flex-1 mb-5">
                {project.description}
              </p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mb-5">
                {project.techStack.map((tech) => (
                  <Badge key={tech} label={tech} color="cyan" />
                ))}
              </div>

              {/* Links */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-gray-400 hover:text-white text-sm font-mono transition-colors"
                  >
                    <Github size={15} /> Code
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-gray-400 hover:text-cyan-400 text-sm font-mono transition-colors"
                  >
                    <ExternalLink size={15} /> Live
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Toggle rest */}
        <AnimatePresence>
          {showAll && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="grid md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8 overflow-hidden"
            >
              {rest.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.07 }}
                  className="group p-5 rounded-xl bg-navy-800/50 border border-white/8 hover:border-white/20 transition-all duration-300 flex flex-col"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-display text-base font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs font-mono text-gray-600 flex-shrink-0 ml-2">{project.year}</span>
                  </div>
                  <p className="text-gray-500 text-xs font-body leading-relaxed flex-1 mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <Badge key={tech} label={tech} color="default" />
                    ))}
                  </div>
                  <div className="flex gap-3">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1 text-gray-500 hover:text-white text-xs font-mono transition-colors">
                        <Github size={13} /> Code
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Show more / less */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <motion.button
            onClick={() => setShowAll(!showAll)}
            className="px-6 py-3 rounded-xl border border-white/15 text-gray-400 hover:text-white hover:border-cyan-400/40 font-mono text-sm transition-all"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {showAll ? '↑ Show Less' : `↓ Show ${rest.length} More Projects`}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
