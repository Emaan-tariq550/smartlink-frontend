import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiAlertOctagon } from 'react-icons/fi';
import LinkBot from '../components/common/LinkBot';
import Button from '../components/common/Button';
import AnimatedBlobs from '../components/landing/AnimatedBlobs';

const ERROR_CONFIG = {
  403: {
    title: "You don't have access",
    description: "You don't have permission to view this page. If you think this is a mistake, contact support.",
  },
  500: {
    title: 'Something went wrong',
    description: "We're having trouble on our end. Please try again in a moment.",
  },
};

const ErrorPage = ({ code = 500 }) => {
  const config = ERROR_CONFIG[code] || ERROR_CONFIG[500];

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
          <FiAlertOctagon className="text-red-500" size={24} />
        </div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl mb-1">{code}</h1>
        <h2 className="font-display font-semibold text-lg mb-3">{config.title}</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">{config.description}</p>
        <Link to="/">
          <Button>
            <FiArrowLeft /> Back to Home
          </Button>
        </Link>
      </motion.div>
    </div>
  );
};

export default ErrorPage;