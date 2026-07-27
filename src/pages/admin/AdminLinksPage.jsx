import React, { useEffect, useState } from 'react';
import { FiSearch, FiSlash, FiCheckCircle, FiTrash2, FiFlag } from 'react-icons/fi';
import toast from 'react-hot-toast';
import Badge from '../../components/common/Badge';
import { SkeletonList, SkeletonTableRow } from '../../components/common/Skeleton';
import { useAdminStore } from '../../store/adminStore';
import { truncateUrl } from '../../utils/formatters';

const AdminLinksPage = () => {
  const { links, isLoading, fetchLinks, disableLink, enableLink, adminDeleteLink } = useAdminStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => fetchLinks({ search, status: statusFilter }), 350);
    return () => clearTimeout(timer);
  }, [search, statusFilter]);

  const handleDisable = async (id) => {
    try {
      await disableLink(id);
      toast.success('Link disabled');
    } catch (error) {
      toast.error('Failed to disable link');
    }
  };

  const handleEnable = async (id) => {
    try {
      await enableLink(id);
      toast.success('Link re-enabled');
    } catch (error) {
      toast.error('Failed to enable link');
    }
  };

  const handleDelete = async (id) => {
    try {
      await adminDeleteLink(id);
      toast.success('Link deleted');
    } catch (error) {
      toast.error('Failed to delete link');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="font-display font-bold text-xl sm:text-2xl">Link Management</h1>
        <div className="flex gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2.5 text-sm outline-none"
          >
            <option value="">All Links</option>
            <option value="flagged">Flagged</option>
            <option value="disabled">Disabled</option>
          </select>
          <div className="relative w-full sm:w-56">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search links..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-9 pr-4 py-2.5 text-sm outline-none"
            />
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 card-shadow overflow-hidden overflow-x-auto">
        <table className="w-full text-sm min-w-[700px]">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 text-left text-xs text-slate-400 uppercase">
              <th className="px-5 py-4">Link</th>
              <th className="px-5 py-4">Owner</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={4}>
                  <SkeletonList count={5} ItemComponent={SkeletonTableRow} />
                </td>
              </tr>
            ) : links.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-5 py-10 text-center text-slate-400">
                  No links found.
                </td>
              </tr>
            ) : (
              links.map((link) => (
                <tr key={link.id} className="border-b border-slate-50 dark:border-slate-800/60 last:border-none">
                  <td className="px-5 py-4 max-w-xs">
                    <p className="font-medium truncate">{link.shortUrl.replace(/^https?:\/\//, '')}</p>
                    <p className="text-xs text-slate-400 truncate">{truncateUrl(link.originalUrl, 50)}</p>
                  </td>
                  <td className="px-5 py-4 text-slate-500 dark:text-slate-400">{link.ownerInfo?.email || '—'}</td>
                  <td className="px-5 py-4">
                    {link.isFlaggedSpam && (
                      <Badge color="amber" className="mr-1">
                        <FiFlag size={10} className="inline mr-0.5" /> Spam
                      </Badge>
                    )}
                    {link.isAdminDisabled ? <Badge color="slate">Disabled</Badge> : <Badge color="green">Active</Badge>}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      {link.isAdminDisabled ? (
                        <button
                          onClick={() => handleEnable(link.id)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-green-500 hover:bg-green-50 dark:hover:bg-green-500/10"
                          title="Enable"
                        >
                          <FiCheckCircle size={15} />
                        </button>
                      ) : (
                        <button
                          onClick={() => handleDisable(link.id)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-500/10"
                          title="Disable"
                        >
                          <FiSlash size={15} />
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(link.id)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                        title="Delete"
                      >
                        <FiTrash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminLinksPage;