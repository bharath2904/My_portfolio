import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Mail, Github, Linkedin, Send, CheckCircle, Phone } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Button } from '../components/ui/Button';
import type { ContactForm } from '../types';

const contactInfo = [
  { icon: Mail, label: 'Email', href: 'mailto:bharathwaj2904@gmail.com' },
  { icon: Phone, label: 'Phone', href: 'tel:+919363113960' },
  { icon: Github, label: 'GitHub', href: 'https://github.com/bharath2904/' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/bharathwaj18' },
];
const API_URL = process.env.VITE_API_URL || 'http://localhost:5000';

export const Contact = () => {
  const { ref, isInView } = useScrollAnimation(0.1);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>();

  const onSubmit = async (data: ContactForm) => {
    setServerError(null);
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || 'Something went wrong.');
      }

      setSubmitted(true);
      reset();
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err: any) {
      setServerError(err.message || 'Failed to send. Please try again.');
    }
  };

  return (
    <section id="contact" className="py-28 bg-navy-950 relative overflow-hidden">
      <div className="absolute left-1/4 bottom-0 w-96 h-96 rounded-full bg-cyan-400/4 blur-[120px]" />

      <div ref={ref} className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="font-mono text-cyan-400 text-sm tracking-widest mb-3">Contact</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Let's Build Something{' '}
            <span className="text-cyan-400">Together</span>
          </h2>
          <p className="text-gray-400 font-body max-w-lg mx-auto">
            Open to full-time roles, freelance projects, or just a chat about backend
            development. Drop a message and I'll respond within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2 space-y-4"
          >
            <p className="font-display text-sm font-semibold text-white uppercase tracking-widest mb-6">
              Reach Out
            </p>

            {contactInfo.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.08 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-navy-800/60 border border-white/8 hover:border-cyan-400/30 hover:bg-navy-800/80 transition-all group"
                whileHover={{ x: 4 }}
              >
                <div className="p-2.5 rounded-lg bg-cyan-400/10 border border-cyan-400/20">
                  <item.icon size={16} className="text-cyan-400" />
                </div>
                <div>
                  <p className="text-gray-500 text-xs font-mono uppercase tracking-wider mb-0.5">{item.label}</p>
                </div>
              </motion.a>
            ))}

            <div className="pt-6 p-5 rounded-xl bg-navy-800/40 border border-white/5">
              <p className="font-mono text-xs text-gray-500 uppercase tracking-widest mb-2">Status</p>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-sm font-body">Available for new opportunities</span>
              </div>
              <p className="mt-2 text-gray-600 text-xs font-body">Based in Chennai, India · Open to remote</p>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="p-8 rounded-2xl bg-navy-800/60 border border-white/8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <CheckCircle size={48} className="text-emerald-400 mb-4" />
                  <h3 className="font-display text-xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-gray-400 font-body text-sm">
                    Thanks for reaching out. I'll get back to you shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">
                        Your Name *
                      </label>
                      <input
                        {...register('name', { required: 'Name is required' })}
                        className="w-full bg-navy-950/60 border border-white/10 rounded-lg px-4 py-3 text-white text-sm font-body placeholder-gray-600 focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/20 transition-all"
                        placeholder="Bharathwaj R"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-red-400 text-xs font-mono">{errors.name.message}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">
                        Email *
                      </label>
                      <input
                        {...register('email', {
                          required: 'Email is required',
                          pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email address' },
                        })}
                        className="w-full bg-navy-950/60 border border-white/10 rounded-lg px-4 py-3 text-white text-sm font-body placeholder-gray-600 focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/20 transition-all"
                        placeholder="hello@email.com"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-red-400 text-xs font-mono">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">
                      Subject *
                    </label>
                    <input
                      {...register('subject', { required: 'Subject is required' })}
                      className="w-full bg-navy-950/60 border border-white/10 rounded-lg px-4 py-3 text-white text-sm font-body placeholder-gray-600 focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/20 transition-all"
                      placeholder="Let's work together"
                    />
                    {errors.subject && (
                      <p className="mt-1.5 text-red-400 text-xs font-mono">{errors.subject.message}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">
                      Message *
                    </label>
                    <textarea
                      {...register('message', {
                        required: 'Message is required',
                        minLength: { value: 20, message: 'Message must be at least 20 characters' },
                      })}
                      rows={5}
                      className="w-full bg-navy-950/60 border border-white/10 rounded-lg px-4 py-3 text-white text-sm font-body placeholder-gray-600 focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/20 transition-all resize-none"
                      placeholder="Tell me about your project or opportunity..."
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-red-400 text-xs font-mono">{errors.message.message}</p>
                    )}
                  </div>
                  {serverError && (
                    <p className="text-red-400 text-xs font-mono text-center py-2">
                      ⚠ {serverError}
                    </p>
                  )}

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-navy-950/30 border-t-navy-950 rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message <Send size={16} />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
