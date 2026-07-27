import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { FiPlus, FiFolder, FiTag, FiEdit2, FiTrash2 } from 'react-icons/fi';
import Button from '../../components/common/Button';
import Modal from '../../components/dashboard/Modal';
import Input from '../../components/common/Input';
import { useOrganizationStore } from '../../store/organizationStore';
import { useLinkStore } from '../../store/linkStore';
import LinkCard from '../../components/dashboard/LinkCard';
import EditLinkModal from '../../components/dashboard/EditLinkModal';
import DeleteConfirmModal from '../../components/dashboard/DeleteConfirmModal';

const COLOR_OPTIONS = ['#6366f1', '#06b6d4', '#f59e0b', '#ec4899', '#22c55e', '#8b5cf6'];

const OrganizePage = () => {
  const { categories, folders, fetchAll, createCategory, deleteCategory, createFolder, deleteFolder } =
    useOrganizationStore();
  const { links, fetchLinks, setFilters, moveLinkToFolder, toggleFavourite } = useLinkStore();

  const [activeTab, setActiveTab] = useState('folders');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newColor, setNewColor] = useState(COLOR_OPTIONS[0]);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [draggedLinkId, setDraggedLinkId] = useState(null);
  const [editingLink, setEditingLink] = useState(null);
  const [deletingLink, setDeletingLink] = useState(null);

  useEffect(() => {
    fetchAll();
  }, []);

  useEffect(() => {
    setFilters({ status: 'active', folder: selectedFolder || '', limit: 50 });
  }, [selectedFolder]);

  useEffect(() => {
    fetchLinks();
  }, [fetchLinks]);

  const handleCreate = async () => {
    if (!newName.trim()) return;
    try {
      if (activeTab === 'folders') {
        await createFolder({ name: newName });
      } else {
        await createCategory({ name: newName, color: newColor });
      }
      toast.success(`${activeTab === 'folders' ? 'Folder' : 'Category'} created`);
      setNewName('');
      setIsModalOpen(false);
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to create');
    }
  };

  const handleDrop = async (folderId) => {
    if (!draggedLinkId) return;
    try {
      await moveLinkToFolder(draggedLinkId, folderId);
      toast.success('Link moved to folder');
      fetchLinks();
    } catch (error) {
      toast.error('Failed to move link');
    }
    setDraggedLinkId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="font-display font-bold text-xl sm:text-2xl">Organize Links</h1>
        <Button onClick={() => setIsModalOpen(true)}>
          <FiPlus /> New {activeTab === 'folders' ? 'Folder' : 'Category'}
        </Button>
      </div>

      <div className="flex gap-2 border-b border-slate-200 dark:border-slate-800">
        {[
          { key: 'folders', label: 'Folders', icon: FiFolder },
          { key: 'categories', label: 'Categories', icon: FiTag },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab.key
                ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-slate-400'
            }`}
          >
            <tab.icon size={15} /> {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'folders' && (
        <>
          <p className="text-xs text-slate-400">Drag a link card onto a folder to organize it.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {folders.map((folder) => (
              <motion.div
                key={folder._id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDrop(folder._id)}
                onClick={() => setSelectedFolder(selectedFolder === folder._id ? null : folder._id)}
                whileHover={{ y: -3 }}
                className={`cursor-pointer rounded-2xl border p-4 sm:p-5 card-shadow transition-colors ${
                  selectedFolder === folder._id
                    ? 'border-primary-400 bg-primary-50 dark:bg-primary-500/10'
                    : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900'
                }`}
              >
                <FiFolder className="text-primary-500 mb-2" size={22} />
                <p className="font-semibold text-sm truncate">{folder.name}</p>
                <p className="text-xs text-slate-400">{folder.linkCount} links</p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteFolder(folder._id);
                    toast.success('Folder deleted');
                  }}
                  className="mt-2 text-xs text-red-400 hover:text-red-500 flex items-center gap-1"
                >
                  <FiTrash2 size={11} /> Delete
                </button>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            {links.map((link) => (
              <div key={link.id} draggable onDragStart={() => setDraggedLinkId(link.id)}>
                <LinkCard
                  link={link}
                  onEdit={setEditingLink}
                  onDelete={(l) => setDeletingLink(l)}
                  onToggleFavourite={toggleFavourite}
                />
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'categories' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <div
              key={cat._id}
              className="rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 card-shadow"
            >
              <span className="w-3 h-3 rounded-full inline-block mb-2" style={{ backgroundColor: cat.color }} />
              <p className="font-semibold text-sm truncate">{cat.name}</p>
              <button
                onClick={() => {
                  deleteCategory(cat._id);
                  toast.success('Category deleted');
                }}
                className="mt-2 text-xs text-red-400 hover:text-red-500 flex items-center gap-1"
              >
                <FiTrash2 size={11} /> Delete
              </button>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={`New ${activeTab === 'folders' ? 'Folder' : 'Category'}`}>
        <div className="space-y-4">
          <Input label="Name" value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="e.g. Marketing" />
          {activeTab === 'categories' && (
            <div className="flex gap-2">
              {COLOR_OPTIONS.map((c) => (
                <button
                  key={c}
                  onClick={() => setNewColor(c)}
                  className={`w-7 h-7 rounded-full border-2 ${newColor === c ? 'border-slate-900 dark:border-white scale-110' : 'border-transparent'}`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          )}
          <Button onClick={handleCreate} className="w-full">
            Create
          </Button>
        </div>
      </Modal>

      <EditLinkModal link={editingLink} isOpen={!!editingLink} onClose={() => setEditingLink(null)} />
      <DeleteConfirmModal link={deletingLink} isOpen={!!deletingLink} permanent={false} onClose={() => setDeletingLink(null)} />
    </div>
  );
};

export default OrganizePage;