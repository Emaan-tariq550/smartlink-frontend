import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';
import LinkBot from '../components/common/LinkBot';
import Button from '../components/common/Button';
import AnimatedBlobs from '../components/landing/AnimatedBlobs';

const NotFoundPage = () => {
  return (
    <div className="relative min-h-[calc(100vh-72px)] flex items-center justify-center px-4 overflow-hidden">
      <AnimatedBlobs />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative text-center max-w-md"
      >
        <LinkBot size={120} mood="sad" className="mx-auto mb-6" />
        <h1 className="font-display font-bold text-6xl sm:text-7xl gradient-text mb-2">404</h1>
        <h2 className="font-display font-semibold text-xl sm:text-2xl mb-3">This link took a wrong turn</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <Link to="/">
          <Button>
            <FiArrowLeft /> Back to Home
          </Button>
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFoundPage;