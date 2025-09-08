import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAppDispatch } from '../../hooks/redux';
import { useSignupMutation } from '../../store/services/authApi';
import { setCredentials } from '../../store/slices/authSlice';
import { addToast } from '../../store/slices/uiSlice';
import { signupSchema, SignupFormData } from '../../utils/validation';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface SignupFormProps {
  onSuccess: () => void;
}

export const SignupForm: React.FC<SignupFormProps> = ({ onSuccess }) => {
  const dispatch = useAppDispatch();
  const [signup, { isLoading }] = useSignupMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupFormData) => {
    try {
      const result = await signup(data).unwrap();

      dispatch(
        setCredentials({
          user: result.user,
          accessToken: result.accessToken,
        })
      );

      dispatch(
        addToast({
          message: `Welcome to EliteStore, ${result.user.name}!`,
          type: 'success',
        })
      );

      onSuccess();
    } catch (error: any) {
      const errorMessage = error?.data?.message || 'Signup failed';

      if (errorMessage.toLowerCase().includes('email')) {
        setError('email', { message: errorMessage });
      } else {
        dispatch(
          addToast({
            message: errorMessage,
            type: 'error',
          })
        );
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Full Name"
        type="text"
        placeholder="Enter your full name"
        {...register('name')}
        error={errors.name?.message}
      />

      <Input
        label="Email"
        type="email"
        placeholder="Enter your email"
        {...register('email')}
        error={errors.email?.message}
      />

      <Input
        label="Password"
        type="password"
        placeholder="Create a password"
        {...register('password')}
        error={errors.password?.message}
        helperText="Must contain at least 8 characters with uppercase, lowercase, and number"
      />

      <div className="flex items-start">
        <input
          type="checkbox"
          required
          className="mt-1 rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
        />
        <div className="ml-3">
          <label className="text-sm text-gray-600 dark:text-gray-400">
            I agree to the{' '}
            <a
              href="/terms"
              className="text-blue-600 hover:text-blue-700 dark:text-blue-400"
            >
              Terms of Service
            </a>{' '}
            and{' '}
            <a
              href="/privacy"
              className="text-blue-600 hover:text-blue-700 dark:text-blue-400"
            >
              Privacy Policy
            </a>
          </label>
        </div>
      </div>

      <Button type="submit" isLoading={isLoading} className="w-full">
        Create Account
      </Button>
    </form>
  );
};
