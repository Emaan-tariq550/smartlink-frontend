import React from 'react';
import { FiAlertTriangle } from 'react-icons/fi';
import toast from 'react-hot-toast';
import Modal from './Modal';
import Button from '../common/Button';
import { useLinkStore } from '../../store/linkStore';

const DeleteConfirmModal = ({ link, isOpen, onClose, permanent = false }) => {
  const { softDeleteLink, permanentDeleteLink, isSubmitting } = useLinkStore();

  if (!link) return null;

  const handleConfirm = async () => {
    try {
      if (permanent) {
        await permanentDeleteLink(link.id);
        toast.success('Link permanently deleted');
      } else {
        await softDeleteLink(link.id);
        toast.success('Link moved to trash');
      }
      onClose();
    } catch (error) {
      const message = error?.response?.data?.message || 'Something went wrong';
      toast.error(message);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={permanent ? 'Delete Permanently' : 'Move to Trash'}>
      <div className="flex flex-col items-center text-center">
        <div className="w-14 h-14 rounded-full bg-red-50 dark:bg-red-500/10 flex items-center justify-center mb-4">
          <FiAlertTriangle className="text-red-500" size={24} />
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          {permanent
            ? `Are you sure you want to permanently delete "${link.shortUrl.replace(/^https?:\/\//, '')}"? This action cannot be undone.`
            : `Are you sure you want to move "${link.shortUrl.replace(/^https?:\/\//, '')}" to trash? You can restore it later.`}
        </p>
        <div className="flex gap-3 w-full">
          <Button variant="secondary" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button
            onClick={handleConfirm}
            isLoading={isSubmitting}
            className="flex-1 !bg-red-500 hover:!shadow-red-500/30 !bg-none"
            style={{ background: '#ef4444' }}
          >
            {permanent ? 'Delete Forever' : 'Move to Trash'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteConfirmModal;