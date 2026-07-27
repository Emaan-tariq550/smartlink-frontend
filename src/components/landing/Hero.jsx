import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiZap } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import Button from '../common/Button';
import LinkBot from '../common/LinkBot';
import ParticleField from '../common/ParticleField';
import FloatingElements from './FloatingElements';
import AnimatedBlobs from './AnimatedBlobs';

const Hero = () => {
  const navigate = useNavigate();
  const [demoUrl, setDemoUrl] = useState('');
  const [shortened, setShortened] = useState(false);

  const handleDemo = (e) => {
    e.preventDefault();
    if (!demoUrl) return;
    setShortened(true);
    setTimeout(() => navigate('/signup'), 900);
  };

  return (
    <section className="relative overflow-hidden pt-16 pb-20 sm:pt-20 sm:pb-28 md:pt-24 md:pb-32">
      <AnimatedBlobs />
      <ParticleField particleCount={40} />
      <FloatingElements />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium mb-6 sm:mb-8"
        >
          <FiZap className="text-accent-500" />
          <span>AI-powered link intelligence, free to start</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, type: 'spring' }}
          className="flex justify-center mb-4 sm:mb-6"
        >
          <LinkBot size={100} className="sm:!w-[130px] sm:!h-[130px]" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="font-display font-bold text-3xl sm:text-4xl md:text-6xl leading-tight tracking-tight mb-4 sm:mb-6"
        >
          Shorten Links.<br className="sm:hidden" /> <span className="gradient-text">Amplify</span> Reach.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="text-sm sm:text-base md:text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto mb-8 sm:mb-10 px-2"
        >
          SmartLink AI turns long, messy URLs into powerful, trackable short links — with analytics, QR codes, and smart redirects built in.
        </motion.p>

        <motion.form
          onSubmit={handleDemo}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-xl mx-auto mb-4 px-2 sm:px-0"
        >
          <div className="relative flex-1">
            <input
              type="url"
              value={demoUrl}
              onChange={(e) => setDemoUrl(e.target.value)}
              placeholder="Paste a long URL here..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3.5 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
            />
            {shortened && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-primary-600 bg-primary-50 dark:bg-primary-500/10 px-2 py-1 rounded-md"
              >
                ✨ smrtlk.co/aB3x
              </motion.span>
            )}
          </div>
          <Button type="submit" className="whitespace-nowrap">
            Shorten Now <FiArrowRight />
          </Button>
        </motion.form>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          className="text-xs text-slate-400"
        >
          No credit card required · Free forever plan · 10,000+ links created
        </motion.p>
      </div>
    </section>
  );
};

export default Hero;