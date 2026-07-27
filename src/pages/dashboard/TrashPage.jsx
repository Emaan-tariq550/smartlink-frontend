import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import LinkCard from '../../components/dashboard/LinkCard';
import LinksTable from '../../components/dashboard/LinksTable';
import EmptyState from '../../components/dashboard/EmptyState';
import DeleteConfirmModal from '../../components/dashboard/DeleteConfirmModal';
import { useLinkStore } from '../../store/linkStore';

const TrashPage = () => {
  const { links, isLoading, fetchLinks, restoreLink, setFilters } = useLinkStore();
  const [deletingLink, setDeletingLink] = useState(null);

  useEffect(() => {
    setFilters({ status: 'trashed', favourite: '', limit: 20 });
  }, []);

  useEffect(() => {
    fetchLinks();
  }, [fetchLinks]);

  const handleRestore = async (id) => {
    try {
      await restoreLink(id);
      toast.success('Link restored successfully');
    } catch (error) {
      toast.error('Failed to restore link');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-xl sm:text-2xl">Trash</h1>
        <p className="text-sm text-slate-400 mt-1">Links here will remain until you permanently delete them.</p>
      </div>

      {!isLoading && links.length === 0 && (
        <EmptyState title="Trash is empty" description="Deleted links will appear here so you can restore them later." />
      )}

      {links.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
            {links.map((link) => (
              <LinkCard
                key={link.id}
                link={link}
                isTrashed
                onRestore={handleRestore}
                onDelete={(l) => setDeletingLink(l)}
              />
            ))}
          </div>
          <LinksTable links={links} isTrashed onRestore={handleRestore} onDelete={(l) => setDeletingLink(l)} />
        </>
      )}

      <DeleteConfirmModal
        link={deletingLink}
        isOpen={!!deletingLink}
        permanent={true}
        onClose={() => setDeletingLink(null)}
      />
    </div>
  );
};

export default TrashPage;