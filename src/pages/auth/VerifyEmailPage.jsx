import React, { useEffect, useState, useRef } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiXCircle, FiLoader } from 'react-icons/fi';
import AuthLayout from '../../components/common/AuthLayout';
import Button from '../../components/common/Button';
import Confetti from '../../components/common/Confetti';
import { useAuthStore } from '../../store/authStore';

const VerifyEmailPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const { verifyEmail } = useAuthStore();
  const navigate = useNavigate();

  const [status, setStatus] = useState('verifying'); // verifying | success | error
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    if (!token) {
      setStatus('error');
      return;
    }

    verifyEmail(token)
      .then(() => setStatus('success'))
      .catch(() => setStatus('error'));
  }, [token, verifyEmail]);

  return (
    <AuthLayout
      title={status === 'verifying' ? 'Verifying your email' : status === 'success' ? 'Email Verified!' : 'Verification Failed'}
      mood={status === 'error' ? 'sad' : 'happy'}
      tagline={status === 'success' ? 'LinkBot is celebrating!' : 'Hang tight...'}
    >
      {status === 'success' && <Confetti count={70} />}

      <div className="flex flex-col items-center text-center py-4">
        {status === 'verifying' && (
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
            <FiLoader size={40} className="text-primary-500" />
          </motion.div>
        )}

        {status === 'success' && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
            <FiCheckCircle size={52} className="text-green-500 mb-4" />
          </motion.div>
        )}

        {status === 'error' && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
            <FiXCircle size={52} className="text-red-500 mb-4" />
          </motion.div>
        )}

        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 mb-6 max-w-xs">
          {status === 'verifying' && 'Please wait while we verify your email address.'}
          {status === 'success' && 'Your email has been verified successfully. You can now log in to your account.'}
          {status === 'error' && 'This verification link is invalid or has expired. Please request a new one.'}
        </p>

        {status === 'success' && (
          <Button className="w-full" onClick={() => navigate('/login')}>
            Continue to Log In
          </Button>
        )}

        {status === 'error' && (
          <Link to="/login" className="w-full">
            <Button variant="secondary" className="w-full">
              Back to Log In
            </Button>
          </Link>
        )}
      </div>
    </AuthLayout>
  );
};

export default VerifyEmailPage;