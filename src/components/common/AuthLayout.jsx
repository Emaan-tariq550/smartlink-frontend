import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiLink } from 'react-icons/fi';
import LinkBot from './LinkBot';
import AnimatedBlobs from '../landing/AnimatedBlobs';

/**
 * Shared shell for all auth pages (login/signup/forgot/reset/verify).
 * Left panel: branding + LinkBot + copy (hidden on small screens).
 * Right panel: the actual form content, passed as children.
 */
const AuthLayout = ({ title, subtitle, mood = 'happy', tagline, children }) => {
  return (
    <div className="relative min-h-[calc(100vh-72px)] flex items-center justify-center px-4 py-10 sm:py-14 overflow-hidden">
      <AnimatedBlobs />

      <div className="relative w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0 items-center">
        {/* Left branding panel */}
        <div className="hidden lg:flex flex-col items-center justify-center glass rounded-3xl p-10 mr-4 min-h-[520px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring' }}
          >
            <LinkBot size={160} mood={mood} />
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-display font-bold text-xl mt-6 text-center"
          >
            {tagline || 'Your links, supercharged.'}
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="text-sm text-slate-500 dark:text-slate-400 text-center mt-2 max-w-xs"
          >
            Analytics, QR codes, smart redirects, and more — all in one beautiful dashboard.
          </motion.p>
        </div>

        {/* Right form panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md mx-auto glass rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl"
        >
          <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg mb-6 lg:hidden">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center text-white">
              <FiLink size={15} />
            </span>
            <span className="gradient-text">SmartLink AI</span>
          </Link>

          <h1 className="font-display font-bold text-2xl sm:text-3xl mb-2">{title}</h1>
          {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 sm:mb-8">{subtitle}</p>}

          {children}
        </motion.div>
      </div>
    </div>
  );
};

export default AuthLayout;