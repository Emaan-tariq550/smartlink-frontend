import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiCopy, FiTrash2, FiSlash, FiCode } from 'react-icons/fi';
import toast from 'react-hot-toast';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/dashboard/Modal';
import Badge from '../../components/common/Badge';
import { useApiKeyStore } from '../../store/apiKeyStore';
import { formatRelativeTime } from '../../utils/formatters';

const DeveloperAPIPage = () => {
  const { apiKeys, isLoading, isSubmitting, fetchApiKeys, createApiKey, revokeApiKey, deleteApiKey } = useApiKeyStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newKeyName, setNewKeyName] = useState('');
  const [generatedKey, setGeneratedKey] = useState(null);

  useEffect(() => {
    fetchApiKeys();
  }, []);

  const handleCreate = async () => {
    if (!newKeyName.trim()) {
      toast.error('Please enter a name for this key');
      return;
    }
    try {
      const rawKey = await createApiKey(newKeyName);
      setGeneratedKey(rawKey);
      setNewKeyName('');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to create API key');
    }
  };

  const handleCopyKey = () => {
    navigator.clipboard.writeText(generatedKey);
    toast.success('API key copied to clipboard');
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setGeneratedKey(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-xl sm:text-2xl">Developer API</h1>
          <p className="text-sm text-slate-400 mt-1">Create API keys to manage links programmatically.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <FiPlus /> New API Key
        </Button>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 sm:p-6 card-shadow">
        <h2 className="font-display font-semibold text-base mb-3 flex items-center gap-2">
          <FiCode /> Quick Start
        </h2>
        <pre className="bg-slate-900 dark:bg-black rounded-xl p-4 text-xs text-green-400 overflow-x-auto">
{`curl -X POST ${import.meta.env.VITE_API_BASE_URL}/public-api/links \\
  -H "x-api-key: YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"originalUrl": "https://example.com"}'`}
        </pre>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 card-shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 text-left text-xs text-slate-400 uppercase">
              <th className="px-5 py-4">Name</th>
              <th className="px-5 py-4">Key</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Last Used</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {apiKeys.length === 0 && !isLoading && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-slate-400">
                  No API keys yet. Create one to get started.
                </td>
              </tr>
            )}
            {apiKeys.map((key) => (
              <tr key={key._id} className="border-b border-slate-50 dark:border-slate-800/60 last:border-none">
                <td className="px-5 py-4 font-medium">{key.name}</td>
                <td className="px-5 py-4 font-mono text-xs text-slate-400">{key.keyPrefix}...</td>
                <td className="px-5 py-4">
                  <Badge color={key.isActive ? 'green' : 'slate'}>{key.isActive ? 'Active' : 'Revoked'}</Badge>
                </td>
                <td className="px-5 py-4 text-slate-400">
                  {key.lastUsedAt ? formatRelativeTime(key.lastUsedAt) : 'Never'}
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1">
                    {key.isActive && (
                      <button
                        onClick={() => {
                          revokeApiKey(key._id);
                          toast.success('API key revoked');
                        }}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-500/10"
                        title="Revoke"
                      >
                        <FiSlash size={14} />
                      </button>
                    )}
                    <button
                      onClick={() => {
                        deleteApiKey(key._id);
                        toast.success('API key deleted');
                      }}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                      title="Delete"
                    >
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={closeModal} title="New API Key">
        {!generatedKey ? (
          <div className="space-y-4">
            <Input
              label="Key Name"
              placeholder="e.g. Production Server"
              value={newKeyName}
              onChange={(e) => setNewKeyName(e.target.value)}
            />
            <Button onClick={handleCreate} isLoading={isSubmitting} className="w-full">
              Generate Key
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-800 p-3 text-xs text-amber-700 dark:text-amber-400">
              Copy this key now — it won't be shown again for security reasons.
            </div>
            <div className="flex items-center gap-2">
              <code className="flex-1 bg-slate-100 dark:bg-slate-800 rounded-lg px-3 py-2.5 text-xs break-all">
                {generatedKey}
              </code>
              <button
                onClick={handleCopyKey}
                className="w-9 h-9 rounded-lg bg-primary-600 text-white flex items-center justify-center flex-shrink-0"
              >
                <FiCopy size={14} />
              </button>
            </div>
            <Button onClick={closeModal} className="w-full">
              Done
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default DeveloperAPIPage;