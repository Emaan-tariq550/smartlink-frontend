import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiLock } from 'react-icons/fi';
import toast from 'react-hot-toast';
import AuthLayout from '../../components/common/AuthLayout';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Confetti from '../../components/common/Confetti';
import { useAuthStore } from '../../store/authStore';
import { getPasswordStrength } from '../../utils/passwordStrength';

const SignupPage = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const { register: registerUser, isSubmitting } = useAuthStore();
  const navigate = useNavigate();
  const [showConfetti, setShowConfetti] = useState(false);

  const passwordValue = watch('password', '');
  const strength = getPasswordStrength(passwordValue);

  const onSubmit = async (formData) => {
    try {
      await registerUser(formData);
      setShowConfetti(true);
      toast.success('Account created! Please check your email to verify.');
    } catch (error) {
      const message = error?.response?.data?.message || 'Registration failed. Please try again.';
      toast.error(message);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start shortening and tracking links in seconds."
      mood="happy"
      tagline="LinkBot is throwing a welcome party!"
    >
      {showConfetti && <Confetti onComplete={() => navigate('/login')} />}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
        <Input
          label="Full Name"
          type="text"
          icon={FiUser}
          placeholder="John Doe"
          error={errors.name?.message}
          {...register('name', {
            required: 'Name is required',
            minLength: { value: 2, message: 'Name must be at least 2 characters' },
          })}
        />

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

        <div>
          <Input
            label="Password"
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

        <label className="flex items-start gap-2.5 text-xs text-slate-500 dark:text-slate-400 cursor-pointer select-none">
          <input
            type="checkbox"
            className="mt-0.5 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
            {...register('terms', { required: 'You must accept the terms to continue' })}
          />
          I agree to the Terms of Service and Privacy Policy
        </label>
        {errors.terms && <p className="text-xs text-red-500 -mt-3">{errors.terms.message}</p>}

        <Button type="submit" isLoading={isSubmitting} className="w-full">
          Create Account
        </Button>
      </form>

      <p className="text-sm text-center text-slate-500 dark:text-slate-400 mt-6 sm:mt-8">
        Already have an account?{' '}
        <Link to="/login" className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
};

export default SignupPage;