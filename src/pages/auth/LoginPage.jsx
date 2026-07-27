import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiLock, FiShield } from 'react-icons/fi';
import toast from 'react-hot-toast';
import AuthLayout from '../../components/common/AuthLayout';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useAuthStore } from '../../store/authStore';

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { login, verifyTwoFactorLogin, isSubmitting } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const [challengeToken, setChallengeToken] = useState(null);
  const [otpCode, setOtpCode] = useState('');

  const onSubmit = async (formData) => {
    try {
      const result = await login(formData);

      if (result.twoFactorRequired) {
        setChallengeToken(result.challengeToken);
        return;
      }

      toast.success('Welcome back!');
      const redirectTo = location.state?.from?.pathname || '/dashboard';
      navigate(redirectTo, { replace: true });
    } catch (error) {
      const message = error?.response?.data?.message || 'Login failed. Please try again.';
      toast.error(message);
    }
  };

  const handleVerify2FA = async (e) => {
    e.preventDefault();
    if (!otpCode) {
      toast.error('Please enter your authentication code');
      return;
    }
    try {
      await verifyTwoFactorLogin({ challengeToken, code: otpCode });
      toast.success('Welcome back!');
      const redirectTo = location.state?.from?.pathname || '/dashboard';
      navigate(redirectTo, { replace: true });
    } catch (error) {
      const message = error?.response?.data?.message || 'Invalid code. Please try again.';
      toast.error(message);
    }
  };

  return (
    <AuthLayout
      title={challengeToken ? 'Two-Factor Verification' : 'Welcome back'}
      subtitle={
        challengeToken
          ? 'Enter the code from your authenticator app, or a backup code.'
          : 'Log in to manage your links and analytics.'
      }
      mood="happy"
      tagline={challengeToken ? 'One more step for security!' : 'LinkBot missed you!'}
    >
      <AnimatePresence mode="wait">
        {!challengeToken ? (
          <motion.div key="password-step" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
              <Input
                label="Email Address"
                type="email"
                icon={FiMail}
                placeholder="you@example.com"
                error={errors.email?.message}
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^\S+@\S+\.\S+$/, message: 'Please enter a valid email' },
                })}
              />

              <Input
                label="Password"
                type="password"
                icon={FiLock}
                placeholder="••••••••"
                error={errors.password?.message}
                {...register('password', { required: 'Password is required' })}
              />

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-slate-500 dark:text-slate-400 cursor-pointer select-none">
                  <input type="checkbox" className="rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
                  Remember me
                </label>
                <Link to="/forgot-password" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">
                  Forgot password?
                </Link>
              </div>

              <Button type="submit" isLoading={isSubmitting} className="w-full">
                Log In
              </Button>
            </form>

            <p className="text-sm text-center text-slate-500 dark:text-slate-400 mt-6 sm:mt-8">
              Don't have an account?{' '}
              <Link to="/signup" className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">
                Sign up free
              </Link>
            </p>
          </motion.div>
        ) : (
          <motion.div key="2fa-step" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
            <form onSubmit={handleVerify2FA} className="space-y-4 sm:space-y-5">
              <div className="flex justify-center mb-2">
                <span className="w-12 h-12 rounded-full bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center">
                  <FiShield className="text-primary-600 dark:text-primary-400" size={20} />
                </span>
              </div>
              <Input
                label="Authentication Code"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value.trim())}
                placeholder="123456 or backup code"
                autoFocus
              />
              <Button type="submit" isLoading={isSubmitting} className="w-full">
                Verify & Log In
              </Button>
              <button
                type="button"
                onClick={() => {
                  setChallengeToken(null);
                  setOtpCode('');
                }}
                className="block w-full text-center text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400"
              >
                Back to login
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </AuthLayout>
  );
};

export default LoginPage;