import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiLink, FiArrowLeft } from 'react-icons/fi';
import LinkBot from '../components/common/LinkBot';
import Button from '../components/common/Button';
import AnimatedBlobs from '../components/landing/AnimatedBlobs';

const LinkNotFoundPage = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      <AnimatedBlobs />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative text-center max-w-md"
      >
        <LinkBot size={110} mood="sad" className="mx-auto mb-6" />
        <div className="w-14 h-14 rounded-full bg-red-50 dark:bg-red-500/10 flex items-center justify-center mx-auto mb-4">
          <FiLink className="text-red-500" size={22} />
        </div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl mb-3">Link not found</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">
          This short link doesn't exist or may have been deleted by its owner.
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

export default LinkNotFoundPage;