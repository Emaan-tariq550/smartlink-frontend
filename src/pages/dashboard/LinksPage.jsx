import React, { useEffect, useState } from 'react';
import { FiSearch, FiPlus, FiUpload, FiDownload, FiFileText } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import LinkCard from '../../components/dashboard/LinkCard';
import LinksTable from '../../components/dashboard/LinksTable';
import EmptyState from '../../components/dashboard/EmptyState';
import EditLinkModal from '../../components/dashboard/EditLinkModal';
import DeleteConfirmModal from '../../components/dashboard/DeleteConfirmModal';
import QRCodeModal from '../../components/dashboard/QRCodeModal';
import BulkShortenerModal from '../../components/dashboard/BulkShortenerModal';
import CsvImportModal from '../../components/dashboard/CsvImportModal';
import Button from '../../components/common/Button';
import { useLinkStore } from '../../store/linkStore';

const LinksPage = () => {
  const { links, isLoading, fetchLinks, toggleFavourite, setFilters, filters, exportCsv, downloadSummaryReport } =
    useLinkStore();
  const [editingLink, setEditingLink] = useState(null);
  const [deletingLink, setDeletingLink] = useState(null);
  const [qrLink, setQrLink] = useState(null);
  const [searchInput, setSearchInput] = useState('');
  const [isBulkOpen, setIsBulkOpen] = useState(false);
  const [isCsvOpen, setIsCsvOpen] = useState(false);

  useEffect(() => {
    setFilters({ status: 'active', favourite: '', limit: 12 });
  }, []);

  useEffect(() => {
    fetchLinks();
  }, [fetchLinks, filters]);

  useEffect(() => {
    const timer = setTimeout(() => setFilters({ search: searchInput }), 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const handleExport = async () => {
    try {
      await exportCsv();
      toast.success('CSV export started');
    } catch (error) {
      toast.error('Export failed');
    }
  };

  const handlePdfReport = async () => {
    try {
      await downloadSummaryReport();
      toast.success('PDF report downloaded');
    } catch (error) {
      toast.error('Report generation failed');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="font-display font-bold text-xl sm:text-2xl">My Links</h1>
        <div className="relative flex-1 sm:flex-none sm:w-64">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search links..."
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-9 pr-4 py-2.5 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => setIsBulkOpen(true)} className="!py-2 !px-3.5 text-xs sm:text-sm">
          <FiPlus size={14} /> Bulk Shorten
        </Button>
        <Button variant="secondary" onClick={() => setIsCsvOpen(true)} className="!py-2 !px-3.5 text-xs sm:text-sm">
          <FiUpload size={14} /> Import CSV
        </Button>
        <Button variant="secondary" onClick={handleExport} className="!py-2 !px-3.5 text-xs sm:text-sm">
          <FiDownload size={14} /> Export CSV
        </Button>
        <Button variant="secondary" onClick={handlePdfReport} className="!py-2 !px-3.5 text-xs sm:text-sm">
          <FiFileText size={14} /> PDF Report
        </Button>
      </div>

      <select
        onChange={(e) => setFilters({ sort: e.target.value })}
        className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-sm outline-none"
      >
        <option value="-createdAt">Newest First</option>
        <option value="createdAt">Oldest First</option>
        <option value="-clicksCount">Most Clicked</option>
        <option value="title">Title (A-Z)</option>
      </select>

      {!isLoading && links.length === 0 && (
        <EmptyState
          title="No links found"
          description="Try a different search, or create links from the dashboard overview."
          action={
            <Link to="/dashboard">
              <Button>
                <FiPlus /> Create Link
              </Button>
            </Link>
          }
        />
      )}

      {links.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
            {links.map((link) => (
              <LinkCard
                key={link.id}
                link={link}
                onEdit={setEditingLink}
                onDelete={(l) => setDeletingLink(l)}
                onToggleFavourite={toggleFavourite}
                onShowQR={setQrLink}
              />
            ))}
          </div>
          <LinksTable
            links={links}
            onEdit={setEditingLink}
            onDelete={(l) => setDeletingLink(l)}
            onToggleFavourite={toggleFavourite}
            onShowQR={setQrLink}
          />
        </>
      )}

      <EditLinkModal link={editingLink} isOpen={!!editingLink} onClose={() => setEditingLink(null)} />
      <DeleteConfirmModal link={deletingLink} isOpen={!!deletingLink} permanent={false} onClose={() => setDeletingLink(null)} />
      <QRCodeModal link={qrLink} isOpen={!!qrLink} onClose={() => setQrLink(null)} />
      <BulkShortenerModal isOpen={isBulkOpen} onClose={() => setIsBulkOpen(false)} />
      <CsvImportModal isOpen={isCsvOpen} onClose={() => setIsCsvOpen(false)} />
    </div>
  );
};

export default LinksPage;