import React from 'react';
import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';

const testimonials = [
  {
    name: 'Ayesha Khan',
    role: 'Digital Marketer',
    quote:
      'SmartLink AI replaced three different tools for me. The analytics dashboard alone is worth switching for.',
    rating: 5,
  },
  {
    name: 'Daniyal Ahmed',
    role: 'Software Developer',
    quote:
      'The developer API is clean and well documented. Integrated it into our product in under an hour.',
    rating: 5,
  },
  {
    name: 'Sara Malik',
    role: 'Content Creator',
    quote:
      'I love the QR code generator and smart redirects — my Instagram bio link finally works the way I want it to.',
    rating: 5,
  },
  {
    name: 'Hamza Raza',
    role: 'Startup Founder',
    quote:
      'Clean UI, fast performance, and genuinely useful free tier. Exactly what a growing team needs.',
    rating: 4,
  },
];

const Testimonials = () => {
  return (
    <section className="relative py-16 sm:py-20 md:py-28 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-primary-600 dark:text-primary-400 font-semibold text-xs sm:text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl mt-3">
            Loved by <span className="gradient-text">creators & teams</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 card-shadow flex flex-col"
            >
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, idx) => (
                  <FiStar
                    key={idx}
                    size={14}
                    className={idx < t.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-700'}
                  />
                ))}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1 mb-4">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-xs font-semibold">
                  {t.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;