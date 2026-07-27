import React from 'react';
import { motion } from 'framer-motion';
import { FiLink, FiSettings, FiShare2 } from 'react-icons/fi';

const steps = [
  {
    icon: FiLink,
    title: 'Paste Your Link',
    description: 'Drop in any long URL you want to shorten and share.',
  },
  {
    icon: FiSettings,
    title: 'Customize It',
    description: 'Add a custom alias, set expiry, enable password protection, and more.',
  },
  {
    icon: FiShare2,
    title: 'Share & Track',
    description: 'Share your short link anywhere and watch real-time analytics roll in.',
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="relative py-16 sm:py-20 md:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
          <span className="text-primary-600 dark:text-primary-400 font-semibold text-xs sm:text-sm uppercase tracking-wider">
            How It Works
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl mt-3">
            Three steps to <span className="gradient-text">smarter links</span>
          </h2>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          <div className="hidden md:block absolute top-8 left-[16.5%] right-[16.5%] h-0.5 bg-gradient-to-r from-primary-300 via-accent-300 to-primary-300 dark:from-primary-800 dark:via-accent-800 dark:to-primary-800" />

          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 text-white flex items-center justify-center shadow-lg shadow-primary-500/30 mb-5">
                <step.icon size={26} />
              </div>
              <span className="text-xs font-bold text-primary-500 mb-1">STEP {i + 1}</span>
              <h3 className="font-display font-semibold text-lg mb-2">{step.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;