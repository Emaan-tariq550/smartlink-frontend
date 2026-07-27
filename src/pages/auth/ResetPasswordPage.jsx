import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { FiLock, FiAlertTriangle } from 'react-icons/fi';
import toast from 'react-hot-toast';
import AuthLayout from '../../components/common/AuthLayout';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useAuthStore } from '../../store/authStore';
import { getPasswordStrength } from '../../utils/passwordStrength';

const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const navigate = useNavigate();
  const { resetPassword, isSubmitting } = useAuthStore();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const passwordValue = watch('password', '');
  const strength = getPasswordStrength(passwordValue);

  useEffect(() => {
    if (!token) {
      toast.error('Invalid or missing reset token');
    }
  }, [token]);

  const onSubmit = async (formData) => {
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    try {
      await resetPassword({ token, password: formData.password });
      toast.success('Password reset successfully! Please log in.');
      navigate('/login');
    } catch (error) {
      const message = error?.response?.data?.message || 'Reset failed. The link may have expired.';
      toast.error(message);
    }
  };

  if (!token) {
    return (
      <AuthLayout title="Invalid Link" mood="sad" tagline="Something's not right...">
        <div className="text-center py-4">
          <div className="w-14 h-14 rounded-full bg-red-50 dark:bg-red-500/10 flex items-center justify-center mx-auto mb-4">
            <FiAlertTriangle className="text-red-500" size={24} />
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
            This password reset link is invalid or has expired. Please request a new one.
          </p>
          <Link to="/forgot-password">
            <Button className="w-full">Request New Link</Button>
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Set a new password"
      subtitle="Make sure it's at least 8 characters and hard to guess."
      mood="happy"
      tagline="Almost there!"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
        <div>
          <Input
            label="New Password"
            type="password"
            icon={FiLock}
            placeholder="••••••••"
            error={errors.password?.message}
            {...register('password', {
              required: 'Password is required',
              minLength: { value: 8, message: 'Password must be at least 8 characters' },
              pattern: {
                value: /^(?=.*[A-Za-z])(?=.*\d).+$/,
                message: 'Password must contain letters and numbers',
              },
            })}
          />
          {passwordValue && (
            <div className="mt-2">
              <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${strength.color}`}
                  style={{ width: `${strength.percent}%` }}
                />
              </div>
              <p className="text-xs text-slate-400 mt-1">{strength.label}</p>
            </div>
          )}
        </div>

        <Input
          label="Confirm New Password"
          type="password"
          icon={FiLock}
          placeholder="••••••••"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword', { required: 'Please confirm your password' })}
        />

        <Button type="submit" isLoading={isSubmitting} className="w-full">
          Reset Password
        </Button>
      </form>
    </AuthLayout>
  );
};

export default ResetPasswordPage;