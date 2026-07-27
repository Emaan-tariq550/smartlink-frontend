import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiStar,
  FiEdit2,
  FiTrash2,
  FiExternalLink,
  FiLock,
  FiEye,
  FiEyeOff,
  FiRotateCcw,
  FiBarChart2,
  FiClock,
  FiGrid as FiQRCode,
} from 'react-icons/fi';
import CopyButton from './CopyButton';
import { formatRelativeTime, truncateUrl } from '../../utils/formatters';

const LinkCard = ({ link, onEdit, onDelete, onToggleFavourite, onRestore, onShowQR, isTrashed = false }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 sm:p-5 card-shadow transition-colors duration-200 hover:border-primary-200 dark:hover:border-primary-800"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <a
              href={link.shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-sm sm:text-base text-primary-600 dark:text-primary-400 hover:underline truncate"
            >
              {link.shortUrl.replace(/^https?:\/\//, '')}
            </a>
            {link.isPasswordProtected && (
              <span title="Password protected">
                <FiLock size={12} className="text-amber-500 flex-shrink-0" />
              </span>
            )}
            <span title={link.visibility === 'private' ? 'Private' : 'Public'}>
              {link.visibility === 'private' ? (
                <FiEyeOff size={12} className="text-slate-400 flex-shrink-0" />
              ) : (
                <FiEye size={12} className="text-slate-400 flex-shrink-0" />
              )}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 truncate">{truncateUrl(link.originalUrl, 50)}</p>
          {link.title && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">{link.title}</p>}
          {link.tags?.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-1.5">
              {link.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {!isTrashed && (
          <button
            onClick={() => onToggleFavourite(link.id)}
            className="flex-shrink-0"
            title={link.isFavourite ? 'Remove from favourites' : 'Add to favourites'}
          >
            <FiStar
              size={18}
              className={
                link.isFavourite
                  ? 'fill-amber-400 text-amber-400'
                  : 'text-slate-300 dark:text-slate-600 hover:text-amber-400'
              }
            />
          </button>
        )}
      </div>

      <div className="flex items-center gap-4 text-xs text-slate-400 mb-4">
        <RouterLink
          to={`/dashboard/analytics/${link.id}`}
          className="flex items-center gap-1 hover:text-primary-600 dark:hover:text-primary-400"
        >
          <FiBarChart2 size={12} /> {link.clicksCount} clicks
        </RouterLink>
        <span className="flex items-center gap-1">
          <FiClock size={12} /> {formatRelativeTime(link.createdAt)}
        </span>
        {!link.neverExpires && link.expiresAt && (
          <span className={`flex items-center gap-1 ${link.isExpired ? 'text-red-500' : ''}`}>
            {link.isExpired ? 'Expired' : `Expires ${formatRelativeTime(link.expiresAt)}`}
          </span>
        )}
      </div>

      <div className="flex items-center gap-1 pt-3 border-t border-slate-50 dark:border-slate-800">
        {isTrashed ? (
          <>
            <button
              onClick={() => onRestore(link.id)}
              className="flex items-center gap-1.5 text-xs font-medium text-primary-600 dark:text-primary-400 px-2.5 py-1.5 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-500/10"
            >
              <FiRotateCcw size={13} /> Restore
            </button>
            <button
              onClick={() => onDelete(link, true)}
              className="flex items-center gap-1.5 text-xs font-medium text-red-500 px-2.5 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 ml-auto"
            >
              <FiTrash2 size={13} /> Delete Forever
            </button>
          </>
        ) : (
          <>
            <CopyButton text={link.shortUrl} />
            <a
              href={link.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-500/10"
              title="Open original URL"
            >
              <FiExternalLink size={15} />
            </a>
            {onShowQR && (
              <button
                onClick={() => onShowQR(link)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-500/10"
                title="QR Code"
              >
                <FiQRCode size={15} />
              </button>
            )}
            <button
              onClick={() => onEdit(link)}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-500/10"
              title="Edit link"
            >
              <FiEdit2 size={15} />
            </button>
            <button
              onClick={() => onDelete(link, false)}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 ml-auto"
              title="Move to trash"
            >
              <FiTrash2 size={15} />
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default LinkCard;