import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMail, FiCheckCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';
import AuthLayout from '../../components/common/AuthLayout';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useAuthStore } from '../../store/authStore';

const ForgotPasswordPage = () => {
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm();
  const { forgotPassword, isSubmitting } = useAuthStore();
  const [emailSent, setEmailSent] = useState(false);

  const onSubmit = async (formData) => {
    try {
      await forgotPassword(formData.email);
      setEmailSent(true);
    } catch (error) {
      const message = error?.response?.data?.message || 'Something went wrong. Please try again.';
      toast.error(message);
    }
  };

  return (
    <AuthLayout
      title={emailSent ? 'Check your inbox' : 'Forgot your password?'}
      subtitle={
        emailSent
          ? undefined
          : "No worries, we'll send you reset instructions."
      }
      mood={emailSent ? 'happy' : 'sad'}
      tagline={emailSent ? 'LinkBot has sent the mail!' : "LinkBot will help you get back in."}
    >
      {emailSent ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-2"
        >
          <div className="w-14 h-14 rounded-full bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center mx-auto mb-4">
            <FiCheckCircle className="text-primary-600 dark:text-primary-400" size={26} />
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
            We've sent password reset instructions to{' '}
            <span className="font-semibold text-slate-700 dark:text-slate-200">{getValues('email')}</span>. Please
            check your inbox and spam folder.
          </p>
          <Link to="/login">
            <Button variant="secondary" className="w-full">
              Back to Log In
            </Button>
          </Link>
        </motion.div>
      ) : (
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

          <Button type="submit" isLoading={isSubmitting} className="w-full">
            Send Reset Link
          </Button>

          <Link
            to="/login"
            className="block text-center text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400"
          >
            Back to Log In
          </Link>
        </form>
      )}
    </AuthLayout>
  );
};

export default ForgotPasswordPage;