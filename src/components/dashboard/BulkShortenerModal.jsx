import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiXCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';
import Modal from './Modal';
import Button from '../common/Button';
import Confetti from '../common/Confetti';
import { useLinkStore } from '../../store/linkStore';

const BulkShortenerModal = ({ isOpen, onClose }) => {
  const { bulkCreate, fetchLinks } = useLinkStore();
  const [textInput, setTextInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [results, setResults] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleSubmit = async () => {
    const urls = textInput
      .split('\n')
      .map((u) => u.trim())
      .filter(Boolean);

    if (urls.length === 0) {
      toast.error('Please enter at least one URL');
      return;
    }

    setIsSubmitting(true);
    try {
      const data = await bulkCreate(urls);
      setResults(data);
      if (data.successCount > 0) {
        setShowConfetti(true);
        fetchLinks();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Bulk creation failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setTextInput('');
    setResults(null);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Bulk URL Shortener" maxWidth="max-w-lg">
      {showConfetti && <Confetti onComplete={() => setShowConfetti(false)} />}

      {!results ? (
        <div className="space-y-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Paste one URL per line. Up to 100 URLs at once.
          </p>
          <textarea
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            rows={8}
            placeholder={'https://example.com/page-one\nhttps://example.com/page-two\nhttps://example.com/page-three'}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 font-mono"
          />
          <Button onClick={handleSubmit} isLoading={isSubmitting} className="w-full">
            Shorten {textInput.split('\n').filter((l) => l.trim()).length || ''} Links
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-sm text-green-600 dark:text-green-400">
              <FiCheckCircle size={16} /> {results.successCount} succeeded
            </div>
            {results.failedCount > 0 && (
              <div className="flex items-center gap-1.5 text-sm text-red-500">
                <FiXCircle size={16} /> {results.failedCount} failed
              </div>
            )}
          </div>
          <div className="max-h-64 overflow-y-auto space-y-2">
            {results.results.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className={`flex items-center gap-2 p-2.5 rounded-lg text-xs ${
                  r.status === 'success'
                    ? 'bg-green-50 dark:bg-green-500/10'
                    : 'bg-red-50 dark:bg-red-500/10'
                }`}
              >
                {r.status === 'success' ? (
                  <FiCheckCircle className="text-green-500 flex-shrink-0" size={14} />
                ) : (
                  <FiXCircle className="text-red-500 flex-shrink-0" size={14} />
                )}
                <span className="truncate flex-1">{r.originalUrl}</span>
                {r.status === 'success' && (
                  <span className="text-primary-600 dark:text-primary-400 flex-shrink-0">
                    {r.link.shortUrl.replace(/^https?:\/\//, '')}
                  </span>
                )}
              </motion.div>
            ))}
          </div>
          <Button variant="secondary" onClick={handleClose} className="w-full">
            Done
          </Button>
        </div>
      )}
    </Modal>
  );
};

export default BulkShortenerModal;