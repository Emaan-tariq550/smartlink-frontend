import React, { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { FiUser, FiCamera, FiTrash2 } from 'react-icons/fi';
import Input from '../common/Input';
import Button from '../common/Button';
import ThemeToggle from '../common/ThemeToggle';
import SaveIndicator from '../common/SaveIndicator';
import { useAuthStore } from '../../store/authStore';
import { useProfileStore } from '../../store/profileStore';

const ProfileTab = () => {
  const { user } = useAuthStore();
  const { updateProfile, uploadAvatar, removeAvatar, isUploadingAvatar } = useProfileStore();
  const { register, handleSubmit } = useForm({ defaultValues: { name: user?.name, email: user?.email } });
  const [saveStatus, setSaveStatus] = useState('idle');
  const fileInputRef = useRef(null);

  const onSubmit = async (formData) => {
    setSaveStatus('saving');
    try {
      await updateProfile({ name: formData.name });
      setSaveStatus('saved');
      toast.success('Profile updated successfully');
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch (error) {
      setSaveStatus('idle');
      toast.error(error?.response?.data?.message || 'Failed to update profile');
    }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      await uploadAvatar(file);
      toast.success('Avatar updated');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to upload avatar');
    }
  };

  const handleRemoveAvatar = async () => {
    try {
      await removeAvatar();
      toast.success('Avatar removed');
    } catch (error) {
      toast.error('Failed to remove avatar');
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 sm:p-7 card-shadow">
        <h2 className="font-display font-semibold text-lg mb-5">Avatar</h2>
        <div className="flex items-center gap-4">
          <div className="relative">
            {user?.avatar ? (
              <img src={user.avatar} alt="Avatar" className="w-16 h-16 rounded-full object-cover" />
            ) : (
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-semibold text-lg">
                {user?.name?.split(' ').map((n) => n[0]).join('').slice(0, 2)}
              </div>
            )}
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploadingAvatar}
              className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-primary-600 text-white flex items-center justify-center shadow-md"
            >
              <FiCamera size={12} />
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
          </div>
          <div>
            <p className="text-sm font-medium">{user?.name}</p>
            <button onClick={handleRemoveAvatar} className="text-xs text-red-400 hover:text-red-500 flex items-center gap-1 mt-1">
              <FiTrash2 size={11} /> Remove avatar
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 sm:p-7 card-shadow">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-semibold text-lg">Profile Information</h2>
          <SaveIndicator status={saveStatus} />
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Full Name" icon={FiUser} {...register('name')} />
          <Input label="Email Address" disabled {...register('email')} />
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

export default ProfileTab;