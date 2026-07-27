import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import Modal from './Modal';
import Input from '../common/Input';
import Button from '../common/Button';
import TagInput from './TagInput';
import NotesEditor from './NotesEditor';
import SmartRedirectBuilder from './SmartRedirectBuilder';
import { useLinkStore } from '../../store/linkStore';
import { useOrganizationStore } from '../../store/organizationStore';
import { useDomainStore } from '../../store/domainStore';

const EditLinkModal = ({ link, isOpen, onClose }) => {
  const { updateLink, isSubmitting } = useLinkStore();
  const { categories, folders } = useOrganizationStore();
  const { domains, fetchDomains } = useDomainStore();
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const [tags, setTags] = useState([]);
  const [smartRedirectEnabled, setSmartRedirectEnabled] = useState(false);
  const [smartRedirectRules, setSmartRedirectRules] = useState([]);

  const removePassword = watch('removePassword');
  const verifiedDomains = domains.filter((d) => d.isVerified);

  useEffect(() => {
    fetchDomains();
  }, []);

  useEffect(() => {
    if (link) {
      reset({
        originalUrl: link.originalUrl,
        title: link.title,
        description: link.description,
        visibility: link.visibility,
        category: link.category?._id || link.category || '',
        folder: link.folder?._id || link.folder || '',
        domainId: '',
        expiresAt: link.expiresAt ? link.expiresAt.slice(0, 16) : '',
        password: '',
        removePassword: false,
      });
      setTags(link.tags || []);
      setSmartRedirectEnabled(link.smartRedirectEnabled || false);
      setSmartRedirectRules(link.smartRedirectRules || []);
    }
  }, [link, reset]);

  if (!link) return null;

  const onSubmit = async (formData) => {
    try {
      await updateLink(link.id, {
        originalUrl: formData.originalUrl,
        title: formData.title,
        description: formData.description,
        visibility: formData.visibility,
        category: formData.category || null,
        folder: formData.folder || null,
        tags,
        password: formData.password || undefined,
        removePassword: formData.removePassword,
        neverExpires: !formData.expiresAt,
        expiresAt: formData.expiresAt || undefined,
        domainId: formData.domainId || undefined,
        removeDomain: !formData.domainId && Boolean(link.domain),
        smartRedirectEnabled,
        smartRedirectRules: smartRedirectEnabled ? smartRedirectRules : [],
      });
      toast.success('Link updated successfully');
      onClose();
    } catch (error) {
      const message = error?.response?.data?.message || 'Failed to update link';
      toast.error(message);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Link" maxWidth="max-w-lg">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Original URL"
          error={errors.originalUrl?.message}
          {...register('originalUrl', {
            required: 'URL is required',
            pattern: { value: /^https?:\/\/.+/, message: 'Must start with http:// or https://' },
          })}
        />
        <Input label="Title" {...register('title')} />

        <TagInput tags={tags} onChange={setTags} />

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Category</label>
            <select
              {...register('category')}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-3 text-sm outline-none"
            >
              <option value="">None</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Folder</label>
            <select
              {...register('folder')}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-3 text-sm outline-none"
            >
              <option value="">None</option>
              {folders.map((f) => (
                <option key={f._id} value={f._id}>
                  {f.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {verifiedDomains.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Branded Domain {link.domain && <span className="text-xs text-slate-400">(currently: {link.domain})</span>}
            </label>
            <select
              {...register('domainId')}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-3 text-sm outline-none"
            >
              <option value="">Use default short domain</option>
              {verifiedDomains.map((d) => (
                <option key={d._id} value={d._id}>
                  {d.hostname}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Visibility</label>
          <select
            {...register('visibility')}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
          >
            <option value="public">Public</option>
            <option value="private">Private</option>
          </select>
        </div>

        <Input label="Expiry Date (leave blank for never)" type="datetime-local" {...register('expiresAt')} />

        {link.isPasswordProtected && !removePassword ? (
          <label className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <input type="checkbox" {...register('removePassword')} className="rounded border-slate-300" />
            Remove password protection
          </label>
        ) : (
          <Input label="Set Password (optional)" type="password" {...register('password')} />
        )}

        <SmartRedirectBuilder
          enabled={smartRedirectEnabled}
          onToggle={setSmartRedirectEnabled}
          rules={smartRedirectRules}
          onChangeRules={setSmartRedirectRules}
        />

        <NotesEditor link={link} />

        <div className="flex gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting} className="flex-1">
            Save Changes
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default EditLinkModal;