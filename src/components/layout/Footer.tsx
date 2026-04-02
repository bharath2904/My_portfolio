import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { scrollToSection } from '../../utils/helpers';

export const Footer = () => {
  return (
    <footer className="border-t border-white/8 bg-navy-950/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <p className="font-display text-xl font-bold text-white mb-3">
              <span className="text-cyan-400">B</span>harathwaj
              <span className="text-cyan-400">.</span>
            </p>
            <p className="text-gray-400 text-sm font-body leading-relaxed">
              Backend Developer based in Chennai, India. Building scalable systems and clean APIs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="font-display text-sm font-semibold text-white mb-4 uppercase tracking-widest">
              Navigate
            </p>
            <ul className="space-y-2">
              {['about', 'skills', 'experience', 'projects', 'contact'].map((s) => (
                <li key={s}>
                  <button
                    onClick={() => scrollToSection(s)}
                    className="text-gray-400 hover:text-cyan-400 text-sm font-body transition-colors capitalize"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-display text-sm font-semibold text-white mb-4 uppercase tracking-widest">
              Connect
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:bharathwaj2904@gmail.com"
                className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 text-sm font-body transition-colors"
              >
                <Mail size={15} />
                bharathwaj2904@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/bharathwaj18/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 text-sm font-body transition-colors"
              >
                <Linkedin size={15} />
                LinkedIn
                <ExternalLink size={12} />
              </a>
              <a
                href="https://github.com/bharath2904/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 text-sm font-body transition-colors"
              >
                <Github size={15} />
                GitHub
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/8 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs font-mono">
            © {new Date().getFullYear()} Bharathwaj R.
          </p>
          <p className="text-gray-600 text-xs font-mono">Chennai, India</p>
        </div>
      </div>
    </footer>
  );
};
