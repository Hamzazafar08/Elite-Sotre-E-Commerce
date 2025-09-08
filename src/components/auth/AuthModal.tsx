import React from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { closeAuthModal, openAuthModal } from '../../store/slices/uiSlice';
import { Modal } from '../ui/Modal';
import { LoginForm } from './LoginForm';
import { SignupForm } from './SignupForm';

export const AuthModal: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isAuthModalOpen, authModalType } = useAppSelector((state) => state.ui);

  const handleClose = () => {
    dispatch(closeAuthModal());
  };

  const switchToSignup = () => {
    dispatch(openAuthModal('signup'));
  };

  const switchToLogin = () => {
    dispatch(openAuthModal('login'));
  };

  return (
    <Modal isOpen={isAuthModalOpen} onClose={handleClose} size="md">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {authModalType === 'login' ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            {authModalType === 'login' 
              ? 'Sign in to your account to continue shopping' 
              : 'Join us and start your shopping journey'
            }
          </p>
        </div>

        {/* Form */}
        {authModalType === 'login' ? (
          <LoginForm onSuccess={handleClose} />
        ) : (
          <SignupForm onSuccess={handleClose} />
        )}

        {/* Switch Form Link */}
        <div className="text-center text-sm text-gray-600 dark:text-gray-400">
          {authModalType === 'login' ? (
            <>
              Don't have an account?{' '}
              <button
                onClick={switchToSignup}
                className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
              >
                Sign up
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                onClick={switchToLogin}
                className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
              >
                Sign in
              </button>
            </>
          )}
        </div>
      </div>
    </Modal>
  );
};