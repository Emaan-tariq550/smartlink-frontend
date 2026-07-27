import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiFlag, FiRefreshCw, FiSlash, FiCheckCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { SkeletonCard } from '../../components/common/Skeleton';
import { useAdminStore } from '../../store/adminStore';
import { truncateUrl } from '../../utils/formatters';

const AdminSpamPage = () => {
  const { flaggedLinks, isLoading, fetchFlaggedLinks, disableLink, rescanLink } = useAdminStore();

  useEffect(() => {
    fetchFlaggedLinks();
  }, []);

  const handleRescan = async (id) => {
    try {
      const result = await rescanLink(id);
      toast[result.isSpam ? 'error' : 'success'](
        result.isSpam ? 'Still flagged: ' + result.reason : 'Link cleared — no longer flagged'
      );
    } catch (error) {
      toast.error('Rescan failed');
    }
  };

  const handleDisable = async (id) => {
    try {
      await disableLink(id);
      toast.success('Link disabled');
      fetchFlaggedLinks();
    } catch (error) {
      toast.error('Failed to disable link');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-xl sm:text-2xl flex items-center gap-2">
          <FiFlag className="text-red-500" /> Spam Detection
        </h1>
        <p className="text-sm text-slate-400 mt-1">Links automatically flagged by keyword and click-velocity heuristics.</p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : flaggedLinks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 p-10 text-center">
          <FiCheckCircle size={28} className="mx-auto text-green-400 mb-3" />
          <p className="text-sm text-slate-400">No flagged links right now. Platform looks clean!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {flaggedLinks.map((link, i) => (
            <motion.div
              key={link.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-red-100 dark:border-red-900/50 p-5 card-shadow"
            >
              <p className="font-semibold text-sm truncate">{link.shortUrl?.replace(/^https?:\/\//, '')}</p>
              <p className="text-xs text-slate-400 truncate mt-0.5">{truncateUrl(link.originalUrl, 60)}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Owner: {link.ownerInfo?.email}</p>
              <div className="mt-3 rounded-lg bg-red-50 dark:bg-red-500/10 px-3 py-2 text-xs text-red-600 dark:text-red-400">
                {link.spamReason}
              </div>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => handleRescan(link.id)}
                  className="flex items-center gap-1.5 text-xs font-medium text-primary-600 dark:text-primary-400 px-2.5 py-1.5 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-500/10"
                >
                  <FiRefreshCw size={12} /> Rescan
                </button>
                <button
                  onClick={() => handleDisable(link.id)}
                  className="flex items-center gap-1.5 text-xs font-medium text-red-500 px-2.5 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 ml-auto"
                >
                  <FiSlash size={12} /> Disable Link
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminSpamPage;