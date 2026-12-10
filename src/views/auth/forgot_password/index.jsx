import { CheckOutlined, LoadingOutlined } from '@ant-design/icons';
import { SIGNIN } from '@/constants/routes';
import { useDocumentTitle, useScrollTop } from '@/hooks';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { resetPassword } from '@/redux/actions/authActions';
import { setAuthStatus } from '@/redux/actions/miscActions';
import AuthLayout from '../AuthLayout';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ForgotPassword = () => {
  const { authStatus, isAuthenticating } = useSelector((state) => ({
    isAuthenticating: state.app.isAuthenticating,
    authStatus: state.app.authStatus
  }));
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  useScrollTop();
  useDocumentTitle('Forgot Password');
  useEffect(() => () => dispatch(setAuthStatus(null)), []);

  const isSent = !!authStatus?.success;

  const onSubmit = (e) => {
    e.preventDefault();
    if (!EMAIL_REGEX.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    dispatch(resetPassword(email.trim()));
  };

  return (
    <AuthLayout
      title="Forgot Password?"
      subtitle="Enter your email and we'll send you a link to reset your password."
      footer={(
        <>
          Remembered it?
          <Link to={SIGNIN}>Back to sign in</Link>
        </>
      )}
    >
      {isSent && <p className="form-success">{authStatus.message}</p>}
      <form className="auth-form" onSubmit={onSubmit} noValidate>
        <div className="input-group">
          <label className={`label-input ${error ? 'label-error' : ''}`} htmlFor="reset-email">
            {error || 'Email'}
          </label>
          <input
            id="reset-email"
            className={`input-form ${error ? 'input-error' : ''}`}
            maxLength={60}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            readOnly={isAuthenticating || isSent}
            type="email"
            value={email}
          />
        </div>
        <button className="button button-cta button-block button-large" disabled={isAuthenticating || isSent} type="submit">
          {isAuthenticating ? <LoadingOutlined /> : <CheckOutlined />}
          {isAuthenticating ? 'Sending' : 'Send Reset Link'}
        </button>
      </form>
    </AuthLayout>
  );
};

export default ForgotPassword;
