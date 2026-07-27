import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiLink, FiBarChart2, FiStar, FiTrash2 } from 'react-icons/fi';
import StatCard from '../../components/dashboard/StatCard';
import URLCreator from '../../components/dashboard/URLCreator';
import LinkCard from '../../components/dashboard/LinkCard';
import LinksTable from '../../components/dashboard/LinksTable';
import EmptyState from '../../components/dashboard/EmptyState';
import EditLinkModal from '../../components/dashboard/EditLinkModal';
import DeleteConfirmModal from '../../components/dashboard/DeleteConfirmModal';
import QRCodeModal from '../../components/dashboard/QRCodeModal';
import CelebrationScreen from '../../components/common/CelebrationScreen';
import SEO from '../../components/common/SEO';
import { useLinkStore } from '../../store/linkStore';

const DashboardHome = () => {
  const { links, stats, isLoading, fetchLinks, fetchStats, toggleFavourite, setFilters } = useLinkStore();
  const [editingLink, setEditingLink] = useState(null);
  const [deletingLink, setDeletingLink] = useState(null);
  const [qrLink, setQrLink] = useState(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const [isFirstLink, setIsFirstLink] = useState(false);

  useEffect(() => {
    setFilters({ status: 'active', limit: 6, sort: '-createdAt' });
    fetchStats();
  }, []);

  useEffect(() => {
    fetchLinks();
  }, [fetchLinks]);

  const handleCreated = () => {
    const wasFirstLink = stats.totalLinks === 0;
    setIsFirstLink(wasFirstLink);
    setShowCelebration(true);
    fetchStats();
    fetchLinks();
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <SEO title="Dashboard" noIndex />

      <CelebrationScreen
        isOpen={showCelebration}
        onClose={() => setShowCelebration(false)}
        title={isFirstLink ? "You created your first link! 🎉" : 'Link created successfully!'}
        message={isFirstLink ? 'Welcome to SmartLink AI — your journey starts here.' : 'LinkBot is proud of you.'}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <StatCard icon={FiLink} label="Total Links" value={stats.totalLinks} delay={0} accent="from-primary-500 to-primary-600" />
        <StatCard icon={FiBarChart2} label="Total Clicks" value={stats.totalClicks} delay={0.05} accent="from-accent-500 to-accent-600" />
        <StatCard icon={FiStar} label="Favourites" value={stats.totalFavourite} delay={0.1} accent="from-amber-400 to-amber-500" />
        <StatCard icon={FiTrash2} label="In Trash" value={stats.totalTrashed} delay={0.15} accent="from-slate-400 to-slate-500" />
      </div>

      <URLCreator onCreated={handleCreated} />

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-semibold text-lg">Recent Links</h2>
        </div>

        {!isLoading && links.length === 0 && (
          <EmptyState
            title="No links yet"
            description="Create your first short link above to see it appear here."
            funny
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
      </div>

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

export default DashboardHome;