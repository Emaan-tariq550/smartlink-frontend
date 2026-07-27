import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiLock, FiArrowRight } from 'react-icons/fi';
import toast from 'react-hot-toast';
import LinkBot from '../components/common/LinkBot';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import AnimatedBlobs from '../components/landing/AnimatedBlobs';
import api from '../lib/axios';

const ProtectedLinkPage = () => {
  const { shortCode } = useParams();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!password) {
      setError('Please enter the password');
      return;
    }

    setIsSubmitting(true);
    try {
      const { data } = await api.post(`/links/public/${shortCode}/verify`, { password });
      window.location.href = data.data.originalUrl;
    } catch (err) {
      const message = err?.response?.data?.message || 'Incorrect password. Please try again.';
      setError(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-12 overflow-hidden">
      <AnimatedBlobs />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-sm glass rounded-3xl p-6 sm:p-8 shadow-xl text-center"
      >
        <div className="flex justify-center mb-4">
          <LinkBot size={90} mood="happy" />
        </div>

        <div className="w-12 h-12 rounded-full bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center mx-auto mb-4">
          <FiLock className="text-primary-600 dark:text-primary-400" size={20} />
        </div>

        <h1 className="font-display font-bold text-xl sm:text-2xl mb-2">This link is protected</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          Enter the password to continue to your destination.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <Input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={error}
          />
          <Button type="submit" isLoading={isSubmitting} className="w-full">
            Continue <FiArrowRight />
          </Button>
        </form>
      </motion.div>
    </div>
  );
};

export default ProtectedLinkPage;