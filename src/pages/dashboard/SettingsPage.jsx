import React from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { FiUser, FiMail } from 'react-icons/fi';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import ThemeToggle from '../../components/common/ThemeToggle';
import { useAuthStore } from '../../store/authStore';

const SettingsPage = () => {
  const { user } = useAuthStore();
  const { register, handleSubmit } = useForm({
    defaultValues: { name: user?.name, email: user?.email },
  });

  const onSubmit = () => {
    toast('Profile updates are coming in a future phase', { icon: '🚧' });
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="font-display font-bold text-xl sm:text-2xl">Settings</h1>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 sm:p-7 card-shadow">
        <h2 className="font-display font-semibold text-lg mb-5">Profile Information</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Full Name" icon={FiUser} {...register('name')} />
          <Input label="Email Address" icon={FiMail} disabled {...register('email')} />
          <Button type="submit" className="w-full sm:w-auto">
            Save Changes
          </Button>
        </form>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 sm:p-7 card-shadow flex items-center justify-between">
        <div>
          <h2 className="font-display font-semibold text-base sm:text-lg mb-1">Appearance</h2>
          <p className="text-sm text-slate-400">Switch between light and dark mode.</p>
        </div>
        <ThemeToggle />
      </div>
    </div>
  );
};

export default SettingsPage;