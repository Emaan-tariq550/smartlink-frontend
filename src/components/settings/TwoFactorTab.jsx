import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { FiShield, FiCheckCircle, FiCopy, FiAlertTriangle } from 'react-icons/fi';
import Button from '../common/Button';
import Input from '../common/Input';
import Confetti from '../common/Confetti';
import { useAuthStore } from '../../store/authStore';
import { useProfileStore } from '../../store/profileStore';

const TwoFactorTab = () => {
  const { user } = useAuthStore();
  const { setup2FA, verify2FA, disable2FA } = useProfileStore();

  const [step, setStep] = useState('idle'); // idle | setup | verify | done
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState('');
  const [manualKey, setManualKey] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [backupCodes, setBackupCodes] = useState([]);
  const [disablePassword, setDisablePassword] = useState('');
  const [showConfetti, setShowConfetti] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleStartSetup = async () => {
    setIsSubmitting(true);
    try {
      const data = await setup2FA();
      setQrCodeDataUrl(data.qrCodeDataUrl);
      setManualKey(data.manualEntryKey);
      setStep('verify');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to start 2FA setup');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerify = async () => {
    if (otpCode.length !== 6) {
      toast.error('Please enter the 6-digit code');
      return;
    }
    setIsSubmitting(true);
    try {
      const codes = await verify2FA(otpCode);
      setBackupCodes(codes);
      setStep('done');
      setShowConfetti(true);
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Invalid code. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDisable = async () => {
    if (!disablePassword) {
      toast.error('Please enter your password');
      return;
    }
    setIsSubmitting(true);
    try {
      await disable2FA(disablePassword);
      toast.success('Two-factor authentication disabled');
      setStep('idle');
      setDisablePassword('');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to disable 2FA');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (user?.twoFactorEnabled && step !== 'done') {
    return (
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 sm:p-7 card-shadow">
        <div className="flex items-center gap-3 mb-5">
          <span className="w-10 h-10 rounded-full bg-green-50 dark:bg-green-500/10 flex items-center justify-center">
            <FiCheckCircle className="text-green-500" size={18} />
          </span>
          <div>
            <h2 className="font-display font-semibold text-base">Two-Factor Authentication is Enabled</h2>
            <p className="text-sm text-slate-400">Your account has an extra layer of security.</p>
          </div>
        </div>

        <div className="max-w-sm space-y-3">
          <Input
            label="Enter password to disable 2FA"
            type="password"
            value={disablePassword}
            onChange={(e) => setDisablePassword(e.target.value)}
          />
          <Button variant="secondary" onClick={handleDisable} isLoading={isSubmitting} className="!text-red-500">
            Disable 2FA
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 sm:p-7 card-shadow">
      {showConfetti && <Confetti onComplete={() => setShowConfetti(false)} />}

      <AnimatePresence mode="wait">
        {step === 'idle' && (
          <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-10 rounded-full bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center">
                <FiShield className="text-primary-600 dark:text-primary-400" size={18} />
              </span>
              <div>
                <h2 className="font-display font-semibold text-base">Two-Factor Authentication</h2>
                <p className="text-sm text-slate-400">Add an extra layer of security using an authenticator app.</p>
              </div>
            </div>
            <Button onClick={handleStartSetup} isLoading={isSubmitting}>
              Enable Two-Factor Auth
            </Button>
          </motion.div>
        )}

        {step === 'verify' && (
          <motion.div key="verify" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
            <h2 className="font-display font-semibold text-base mb-4">Scan QR Code</h2>
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="w-40 h-40 rounded-xl border border-slate-200 dark:border-slate-700 p-2 flex-shrink-0 mx-auto sm:mx-0">
                <img src={qrCodeDataUrl} alt="2FA QR Code" className="w-full h-full" />
              </div>
              <div className="flex-1 space-y-3">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Scan this with Google Authenticator, Authy, or any TOTP app. Or enter this key manually:
                </p>
                <code className="block text-xs bg-slate-100 dark:bg-slate-800 rounded-lg px-3 py-2 break-all">
                  {manualKey}
                </code>
                <Input
                  label="Enter 6-digit code"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="123456"
                  maxLength={6}
                />
                <Button onClick={handleVerify} isLoading={isSubmitting}>
                  Verify & Enable
                </Button>
              </div>
            </div>
          </motion.div>
        )}

        {step === 'done' && (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="flex items-center gap-3 mb-4">
              <FiCheckCircle className="text-green-500" size={24} />
              <h2 className="font-display font-semibold text-base">2FA Enabled Successfully!</h2>
            </div>

            <div className="rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-800 p-3 text-xs text-amber-700 dark:text-amber-400 mb-4 flex items-start gap-2">
              <FiAlertTriangle className="flex-shrink-0 mt-0.5" size={14} />
              Save these backup codes somewhere safe. Each can be used once if you lose access to your authenticator.
            </div>

            <div className="grid grid-cols-2 gap-2 mb-4">
              {backupCodes.map((code) => (
                <code key={code} className="text-xs bg-slate-100 dark:bg-slate-800 rounded-lg px-3 py-2 text-center">
                  {code}
                </code>
              ))}
            </div>

            <Button
              variant="secondary"
              onClick={() => {
                navigator.clipboard.writeText(backupCodes.join('\n'));
                toast.success('Backup codes copied');
              }}
            >
              <FiCopy /> Copy All Codes
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TwoFactorTab;