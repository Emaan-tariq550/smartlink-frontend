import React from 'react';
import { motion } from 'framer-motion';
import {
  FiBarChart2,
  FiShield,
  FiZap,
  FiGrid,
  FiSmartphone,
  FiCode,
} from 'react-icons/fi';

const features = [
  {
    icon: FiZap,
    title: 'Instant Shortening',
    description: 'Convert any long URL into a short, memorable link in milliseconds.',
  },
  {
    icon: FiBarChart2,
    title: 'Real-Time Analytics',
    description: 'Track clicks, devices, browsers, countries, and referrers as they happen.',
  },
  {
    icon: FiGrid,
    title: 'QR Code Generator',
    description: 'Every link comes with a downloadable, high-resolution QR code.',
  },
  {
    icon: FiShield,
    title: 'Password Protection',
    description: 'Keep sensitive links private with password-protected access.',
  },
  {
    icon: FiSmartphone,
    title: 'Smart Redirects',
    description: 'Send visitors to different destinations based on device, country, or browser.',
  },
  {
    icon: FiCode,
    title: 'Developer API',
    description: 'Create, manage, and analyze links programmatically with our REST API.',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5 },
  }),
};

const Features = () => {
  return (
    <section id="features" className="relative py-16 sm:py-20 md:py-28 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary-600 dark:text-primary-400 font-semibold text-xs sm:text-sm uppercase tracking-wider"
          >
            Features
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-2xl sm:text-3xl md:text-4xl mt-3 mb-4"
          >
            Everything you need, <span className="gradient-text">built in</span>
          </motion.h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
            No more juggling five different tools. SmartLink AI brings link management, analytics, and security together.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 card-shadow transition-all duration-300 hover:border-primary-300 dark:hover:border-primary-700"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white mb-4 sm:mb-5 group-hover:scale-110 transition-transform duration-300">
                <feature.icon size={20} />
              </div>
              <h3 className="font-display font-semibold text-base sm:text-lg mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;