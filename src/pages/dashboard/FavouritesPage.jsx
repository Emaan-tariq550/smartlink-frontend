import React, { useEffect, useState } from 'react';
import LinkCard from '../../components/dashboard/LinkCard';
import LinksTable from '../../components/dashboard/LinksTable';
import EmptyState from '../../components/dashboard/EmptyState';
import EditLinkModal from '../../components/dashboard/EditLinkModal';
import DeleteConfirmModal from '../../components/dashboard/DeleteConfirmModal';
import QRCodeModal from '../../components/dashboard/QRCodeModal';
import { useLinkStore } from '../../store/linkStore';

const FavouritesPage = () => {
  const { links, isLoading, fetchLinks, toggleFavourite, setFilters } = useLinkStore();
  const [editingLink, setEditingLink] = useState(null);
  const [deletingLink, setDeletingLink] = useState(null);
  const [qrLink, setQrLink] = useState(null);

  useEffect(() => {
    setFilters({ status: 'active', favourite: 'true', limit: 20 });
  }, []);

  useEffect(() => {
    fetchLinks();
  }, [fetchLinks]);

  return (
    <div className="space-y-6">
      <h1 className="font-display font-bold text-xl sm:text-2xl">Favourite Links</h1>

      {!isLoading && links.length === 0 && (
        <EmptyState
          title="No favourites yet"
          description="Star any link to pin it here for quick access."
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
      <DeleteConfirmModal
        link={deletingLink}
        isOpen={!!deletingLink}
        permanent={false}
        onClose={() => setDeletingLink(null)}
      />
      <QRCodeModal link={qrLink} isOpen={!!qrLink} onClose={() => setQrLink(null)} />
    </div>
  );
};

export default FavouritesPage;