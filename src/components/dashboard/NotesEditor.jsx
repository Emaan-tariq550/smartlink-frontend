import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { FiFileText, FiCheck } from 'react-icons/fi';
import { useLinkStore } from '../../store/linkStore';

const NotesEditor = ({ link }) => {
  const { updateLink } = useLinkStore();
  const [notes, setNotes] = useState(link.notes || '');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await updateLink(link.id, { notes });
      toast.success('Notes saved');
    } catch (error) {
      toast.error('Failed to save notes');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div>
      <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
        <FiFileText size={14} /> Notes
      </label>
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        rows={3}
        placeholder="Add private notes about this link..."
        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 resize-none"
      />
      <button
        onClick={handleSave}
        disabled={isSaving}
        className="mt-2 flex items-center gap-1.5 text-xs font-medium text-primary-600 dark:text-primary-400 disabled:opacity-50"
      >
        <FiCheck size={13} /> Save Notes
      </button>
    </div>
  );
};

export default NotesEditor;