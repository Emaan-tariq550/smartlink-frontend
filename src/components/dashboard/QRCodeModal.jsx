import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiDownload, FiCheck } from 'react-icons/fi';
import toast from 'react-hot-toast';
import Modal from './Modal';
import Button from '../common/Button';
import { useLinkStore } from '../../store/linkStore';

const COLOR_OPTIONS = ['#000000', '#4f46e5', '#06b6d4', '#ec4899', '#22c55e', '#f59e0b'];

const QRCodeModal = ({ link, isOpen, onClose }) => {
  const { generateQR } = useLinkStore();
  const [color, setColor] = useState(link?.qrColor || '#000000');
  const [qrDataUrl, setQrDataUrl] = useState(link?.qrCodeDataUrl || '');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStage, setGenerationStage] = useState('idle'); // idle | scanning | done

  if (!link) return null;

  const handleGenerate = async () => {
    setIsGenerating(true);
    setGenerationStage('scanning');
    try {
      const dataUrl = await generateQR(link.id, color);
      setTimeout(() => {
        setQrDataUrl(dataUrl);
        setGenerationStage('done');
        setIsGenerating(false);
      }, 900);
    } catch (error) {
      toast.error('Failed to generate QR code');
      setIsGenerating(false);
      setGenerationStage('idle');
    }
  };

  const handleDownload = () => {
    const link2 = document.createElement('a');
    link2.href = qrDataUrl;
    link2.download = `smartlink-qr-${link.shortCode}.png`;
    link2.click();
    toast.success('QR code downloaded!');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="QR Code">
      <div className="flex flex-col items-center">
        <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center mb-5 overflow-hidden bg-white">
          <AnimatePresence mode="wait">
            {generationStage === 'scanning' ? (
              <motion.div key="scanning" className="relative w-full h-full flex items-center justify-center">
                <div className="w-32 h-32 grid grid-cols-6 gap-1 opacity-30">
                  {[...Array(36)].map((_, i) => (
                    <div key={i} className={`rounded-sm ${i % 3 === 0 ? 'bg-slate-800' : 'bg-slate-200'}`} />
                  ))}
                </div>
                <motion.div
                  className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary-500 to-transparent"
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                />
              </motion.div>
            ) : qrDataUrl ? (
              <motion.img
                key="qr"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                src={qrDataUrl}
                alt="QR Code"
                className="w-full h-full object-contain p-4"
              />
            ) : (
              <motion.p key="empty" className="text-sm text-slate-400 px-4 text-center">
                Click "Generate" to create a QR code for this link
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-2 mb-5">
          {COLOR_OPTIONS.map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              className={`w-7 h-7 rounded-full border-2 transition-transform ${
                color === c ? 'border-primary-500 scale-110' : 'border-transparent'
              }`}
              style={{ backgroundColor: c }}
            >
              {color === c && <FiCheck className="text-white mx-auto" size={12} />}
            </button>
          ))}
        </div>

        <div className="flex gap-3 w-full">
          <Button variant="secondary" onClick={handleGenerate} isLoading={isGenerating} className="flex-1">
            {qrDataUrl ? 'Regenerate' : 'Generate'}
          </Button>
          {qrDataUrl && (
            <Button onClick={handleDownload} className="flex-1">
              <FiDownload /> Download
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default QRCodeModal;