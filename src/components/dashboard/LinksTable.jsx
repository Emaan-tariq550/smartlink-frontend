import React from 'react';
import { Link } from 'react-router-dom';
import {
  FiStar,
  FiEdit2,
  FiTrash2,
  FiExternalLink,
  FiLock,
  FiRotateCcw,
  FiBarChart2,
  FiGrid as FiQRCode,
} from 'react-icons/fi';
import CopyButton from './CopyButton';
import { formatRelativeTime, truncateUrl } from '../../utils/formatters';

const LinksTable = ({ links, onEdit, onDelete, onToggleFavourite, onRestore, onShowQR, isTrashed = false }) => {
  return (
    <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 card-shadow">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100 dark:border-slate-800 text-left text-xs text-slate-400 uppercase tracking-wider">
            <th className="px-5 py-4 font-medium">Link</th>
            <th className="px-5 py-4 font-medium">Clicks</th>
            <th className="px-5 py-4 font-medium">Created</th>
            <th className="px-5 py-4 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {links.map((link) => (
            <tr
              key={link.id}
              className="border-b border-slate-50 dark:border-slate-800/60 last:border-none hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors"
            >
              <td className="px-5 py-4 max-w-xs">
                <div className="flex items-center gap-2">
                  <a
                    href={link.shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-primary-600 dark:text-primary-400 hover:underline truncate"
                  >
                    {link.shortUrl.replace(/^https?:\/\//, '')}
                  </a>
                  {link.isPasswordProtected && <FiLock size={12} className="text-amber-500 flex-shrink-0" />}
                </div>
                <p className="text-xs text-slate-400 truncate mt-0.5">{truncateUrl(link.originalUrl, 55)}</p>
              </td>
              <td className="px-5 py-4 font-medium">
                {isTrashed ? (
                  <span>{link.clicksCount}</span>
                ) : (
                  <Link
                    to={`/dashboard/analytics/${link.id}`}
                    className="flex items-center gap-1.5 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    title="View analytics"
                  >
                    <FiBarChart2 size={13} className="text-slate-400" />
                    {link.clicksCount}
                  </Link>
                )}
              </td>
              <td className="px-5 py-4 text-slate-400">{formatRelativeTime(link.createdAt)}</td>
              <td className="px-5 py-4">
                <div className="flex items-center justify-end gap-1">
                  {isTrashed ? (
                    <>
                      <button
                        onClick={() => onRestore(link.id)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-500/10"
                        title="Restore"
                      >
                        <FiRotateCcw size={15} />
                      </button>
                      <button
                        onClick={() => onDelete(link, true)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                        title="Delete forever"
                      >
                        <FiTrash2 size={15} />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => onToggleFavourite(link.id)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-amber-50 dark:hover:bg-amber-500/10"
                        title="Favourite"
                      >
                        <FiStar
                          size={15}
                          className={link.isFavourite ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-600'}
                        />
                      </button>
                      <CopyButton text={link.shortUrl} />
                      <a
                        href={link.originalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-500/10"
                        title="Open"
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
                        title="Edit"
                      >
                        <FiEdit2 size={15} />
                      </button>
                      <button
                        onClick={() => onDelete(link, false)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                        title="Delete"
                      >
                        <FiTrash2 size={15} />
                      </button>
                    </>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LinksTable;