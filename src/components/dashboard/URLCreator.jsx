import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { FiLink2, FiSettings, FiCopy, FiCheck, FiChevronDown } from 'react-icons/fi';
import toast from 'react-hot-toast';
import Button from '../common/Button';
import Input from '../common/Input';
import LinkBot from '../common/LinkBot';
import { useLinkStore } from '../../store/linkStore';

const URLCreator = ({ onCreated }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const { createLink, isSubmitting } = useLinkStore();

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [morphState, setMorphState] = useState('idle');
  const [createdLink, setCreatedLink] = useState(null);
  const [copied, setCopied] = useState(false);

  const onSubmit = async (formData) => {
    setMorphState('morphing');
    try {
      const payload = {
        originalUrl: formData.originalUrl,
        customAlias: formData.customAlias || undefined,
        title: formData.title || undefined,
        visibility: formData.visibility || 'public',
        password: formData.password || undefined,
        neverExpires: !formData.expiresAt,
        expiresAt: formData.expiresAt || undefined,
      };

      const link = await createLink(payload);

      setTimeout(() => {
        setCreatedLink(link);
        setMorphState('done');
        onCreated && onCreated(link);
      }, 700);
    } catch (error) {
      setMorphState('idle');
      const message = error?.response?.data?.message || 'Failed to create link';
      toast.error(message);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(createdLink.shortUrl);
    setCopied(true);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    reset();
    setCreatedLink(null);
    setMorphState('idle');
    setShowAdvanced(false);
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 sm:p-7 card-shadow">
      <h2 className="font-display font-semibold text-lg sm:text-xl mb-1">Create a new link</h2>
      <p className="text-sm text-slate-400 mb-5 sm:mb-6">Paste a long URL and customize it however you like.</p>

      <AnimatePresence mode="wait">
        {morphState !== 'done' ? (
          <motion.form key="form" exit={{ opacity: 0 }} onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative overflow-hidden">
                <AnimatePresence mode="wait">
                  {morphState === 'idle' ? (
                    <motion.div key="input" exit={{ opacity: 0, y: -10 }}>
                      <Input
                        icon={FiLink2}
                        placeholder="https://example.com/your-really-long-url"
                        error={errors.originalUrl?.message}
                        {...register('originalUrl', {
                          required: 'Please enter a URL',
                          pattern: { value: /^https?:\/\/.+/, message: 'URL must start with http:// or https://' },
                        })}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="morphing"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="w-full rounded-xl border border-primary-200 dark:border-primary-800 bg-primary-50 dark:bg-primary-500/10 px-4 py-3.5 flex items-center gap-3"
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                        className="w-4 h-4 border-2 border-primary-300 border-t-primary-600 rounded-full flex-shrink-0"
                      />
                      <span className="text-sm text-primary-700 dark:text-primary-300 font-medium">
                        Generating your smart link...
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <Button type="submit" isLoading={isSubmitting} className="sm:w-auto w-full whitespace-nowrap">
                Shorten Link
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setShowAdvanced((s) => !s)}
              className="flex items-center gap-1.5 text-sm font-medium text-primary-600 dark:text-primary-400"
            >
              <FiSettings size={14} />
              Advanced Options
              <motion.span animate={{ rotate: showAdvanced ? 180 : 0 }}>
                <FiChevronDown size={14} />
              </motion.span>
            </button>

            <AnimatePresence>
              {showAdvanced && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <Input label="Custom Alias (optional)" placeholder="my-link" {...register('customAlias')} />
                    <Input label="Title (optional)" placeholder="My awesome link" {...register('title')} />
                    <Input
                      label="Password (optional)"
                      type="password"
                      placeholder="Protect this link"
                      {...register('password')}
                    />
                    <Input label="Expiry Date (optional)" type="datetime-local" {...register('expiresAt')} />
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        Visibility
                      </label>
                      <select
                        {...register('visibility')}
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
                      >
                        <option value="public">Public</option>
                        <option value="private">Private</option>
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring' }}
            className="rounded-2xl bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-500/10 dark:to-accent-500/10 border border-primary-100 dark:border-primary-800 p-5 sm:p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <LinkBot size={44} mood="dancing" />
              <div>
                <p className="text-sm font-semibold text-green-700 dark:text-green-400">Link created successfully!</p>
                <p className="text-xs text-slate-400">LinkBot is celebrating with you 🎉</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="flex-1 bg-white dark:bg-slate-900 rounded-xl px-4 py-3 text-sm font-medium truncate border border-slate-100 dark:border-slate-800">
                {createdLink.shortUrl}
              </div>
              <Button onClick={handleCopy} variant="secondary" className="sm:w-auto w-full">
                {copied ? <FiCheck /> : <FiCopy />} {copied ? 'Copied' : 'Copy'}
              </Button>
            </div>
            <button
              onClick={handleReset}
              className="mt-4 text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline"
            >
              + Create another link
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default URLCreator;