import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiUploadCloud, FiFile, FiCheckCircle, FiXCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';
import Modal from './Modal';
import Button from '../common/Button';
import Confetti from '../common/Confetti';
import { useLinkStore } from '../../store/linkStore';

const CsvImportModal = ({ isOpen, onClose }) => {
  const { importCsv, fetchLinks } = useLinkStore();
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [results, setResults] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const inputRef = useRef(null);

  const handleFile = (selectedFile) => {
    if (!selectedFile.name.toLowerCase().endsWith('.csv')) {
      toast.error('Please upload a CSV file');
      return;
    }
    setFile(selectedFile);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) handleFile(droppedFile);
  };

  const handleImport = async () => {
    if (!file) return;
    setIsSubmitting(true);
    try {
      const data = await importCsv(file);
      setResults(data);
      if (data.successCount > 0) {
        setShowConfetti(true);
        fetchLinks();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'CSV import failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setFile(null);
    setResults(null);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Import Links from CSV" maxWidth="max-w-lg">
      {showConfetti && <Confetti onComplete={() => setShowConfetti(false)} />}

      {!results ? (
        <div className="space-y-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            CSV should include an <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1 rounded">originalUrl</code> column. Optional: <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1 rounded">title</code>, <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1 rounded">tags</code> (semicolon-separated).
          </p>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            className={`rounded-2xl border-2 border-dashed p-8 text-center cursor-pointer transition-colors ${
              isDragging
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10'
                : 'border-slate-200 dark:border-slate-700 hover:border-primary-300'
            }`}
          >
            <input
              ref={inputRef}
              type="file"
              accept=".csv"
              className="hidden"
              onChange={(e) => e.target.files[0] && handleFile(e.target.files[0])}
            />
            {file ? (
              <div className="flex items-center justify-center gap-2 text-sm">
                <FiFile className="text-primary-500" />
                <span className="font-medium">{file.name}</span>
              </div>
            ) : (
              <>
                <FiUploadCloud size={32} className="mx-auto text-slate-300 dark:text-slate-600 mb-3" />
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Drag & drop your CSV here, or click to browse
                </p>
              </>
            )}
          </div>

          <Button onClick={handleImport} isLoading={isSubmitting} disabled={!file} className="w-full">
            Import Links
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-sm text-green-600 dark:text-green-400">
              <FiCheckCircle size={16} /> {results.successCount} imported
            </div>
            {results.failedCount > 0 && (
              <div className="flex items-center gap-1.5 text-sm text-red-500">
                <FiXCircle size={16} /> {results.failedCount} failed
              </div>
            )}
          </div>
          <div className="max-h-64 overflow-y-auto space-y-2">
            {results.results.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className={`flex items-center gap-2 p-2.5 rounded-lg text-xs ${
                  r.status === 'success' ? 'bg-green-50 dark:bg-green-500/10' : 'bg-red-50 dark:bg-red-500/10'
                }`}
              >
                {r.status === 'success' ? (
                  <FiCheckCircle className="text-green-500 flex-shrink-0" size={14} />
                ) : (
                  <FiXCircle className="text-red-500 flex-shrink-0" size={14} />
                )}
                <span className="truncate flex-1">{r.originalUrl}</span>
              </motion.div>
            ))}
          </div>
          <Button variant="secondary" onClick={handleClose} className="w-full">
            Done
          </Button>
        </div>
      )}
    </Modal>
  );
};

export default CsvImportModal;