import React from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { FiLock, FiCheckCircle } from 'react-icons/fi';
import Input from '../common/Input';
import Button from '../common/Button';
import { useProfileStore } from '../../store/profileStore';

const SecurityTab = () => {
  const { changePassword, isSubmitting } = useProfileStore();
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const newPassword = watch('newPassword', '');

  const onSubmit = async (formData) => {
    if (formData.newPassword !== formData.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    try {
      await changePassword({ currentPassword: formData.currentPassword, newPassword: formData.newPassword });
      toast.custom(
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-2 bg-green-600 text-white rounded-xl px-4 py-3 shadow-lg text-sm"
        >
          <FiCheckCircle /> Password changed successfully!
        </motion.div>
      );
      reset();
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to change password');
    }
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 sm:p-7 card-shadow">
      <h2 className="font-display font-semibold text-lg mb-1">Change Password</h2>
      <p className="text-sm text-slate-400 mb-5">You'll be logged out of all devices after changing your password.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md">
        <Input
          label="Current Password"
          type="password"
          icon={FiLock}
          error={errors.currentPassword?.message}
          {...register('currentPassword', { required: 'Current password is required' })}
        />
        <Input
          label="New Password"
          type="password"
          icon={FiLock}
          error={errors.newPassword?.message}
          {...register('newPassword', {
            required: 'New password is required',
            minLength: { value: 8, message: 'Must be at least 8 characters' },
            pattern: { value: /^(?=.*[A-Za-z])(?=.*\d).+$/, message: 'Must contain letters and numbers' },
          })}
        />
        <Input
          label="Confirm New Password"
          type="password"
          icon={FiLock}
          error={errors.confirmPassword?.message}
          {...register('confirmPassword', { required: 'Please confirm your new password' })}
        />
        <Button type="submit" isLoading={isSubmitting} className="w-full sm:w-auto">
          Update Password
        </Button>
      </form>
    </div>
  );
};

export default SecurityTab;