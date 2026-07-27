import React, { useEffect, useState } from 'react';
import { FiPlus, FiCheckCircle, FiClock, FiTrash2, FiGlobe } from 'react-icons/fi';
import toast from 'react-hot-toast';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/dashboard/Modal';
import Badge from '../../components/common/Badge';
import { useDomainStore } from '../../store/domainStore';

const DomainsPage = () => {
  const { domains, isSubmitting, fetchDomains, addDomain, verifyDomain, deleteDomain } = useDomainStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hostname, setHostname] = useState('');
  const [instructions, setInstructions] = useState(null);

  useEffect(() => {
    fetchDomains();
  }, []);

  const handleAdd = async () => {
    if (!hostname.trim()) {
      toast.error('Please enter a domain');
      return;
    }
    try {
      const data = await addDomain(hostname);
      setInstructions(data.instructions);
      setHostname('');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to add domain');
    }
  };

  const handleVerify = async (id) => {
    try {
      await verifyDomain(id);
      toast.success('Domain verified successfully!');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Verification failed');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-xl sm:text-2xl">Branded Domains</h1>
          <p className="text-sm text-slate-400 mt-1">Use your own domain for short links.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <FiPlus /> Add Domain
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {domains.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 p-10 text-center">
            <FiGlobe size={28} className="mx-auto text-slate-300 dark:text-slate-600 mb-3" />
            <p className="text-sm text-slate-400">No custom domains added yet.</p>
          </div>
        )}
        {domains.map((domain) => (
          <div
            key={domain._id}
            className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 card-shadow"
          >
            <div className="flex items-start justify-between mb-2">
              <p className="font-semibold text-sm">{domain.hostname}</p>
              <Badge color={domain.isVerified ? 'green' : 'amber'}>
                {domain.isVerified ? (
                  <span className="flex items-center gap-1">
                    <FiCheckCircle size={11} /> Verified
                  </span>
                ) : (
                  <span className="flex items-center gap-1">
                    <FiClock size={11} /> Pending
                  </span>
                )}
              </Badge>
            </div>
            <div className="flex items-center gap-2 mt-3">
              {!domain.isVerified && (
                <Button variant="secondary" onClick={() => handleVerify(domain._id)} className="!py-2 !px-3 text-xs">
                  Verify Now
                </Button>
              )}
              <button
                onClick={() => {
                  deleteDomain(domain._id);
                  toast.success('Domain removed');
                }}
                className="text-xs text-red-400 hover:text-red-500 flex items-center gap-1 ml-auto"
              >
                <FiTrash2 size={12} /> Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setInstructions(null);
        }}
        title="Add Custom Domain"
      >
        {!instructions ? (
          <div className="space-y-4">
            <Input
              label="Domain"
              placeholder="links.yourbrand.com"
              value={hostname}
              onChange={(e) => setHostname(e.target.value)}
            />
            <Button onClick={handleAdd} isLoading={isSubmitting} className="w-full">
              Add Domain
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl bg-primary-50 dark:bg-primary-500/10 p-4 text-sm text-primary-700 dark:text-primary-400">
              {instructions}
            </div>
            <p className="text-xs text-slate-400">
              DNS changes can take a few minutes to propagate. Click "Verify Now" on your domain once you've added the record.
            </p>
            <Button
              onClick={() => {
                setIsModalOpen(false);
                setInstructions(null);
              }}
              className="w-full"
            >
              Got it
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default DomainsPage;