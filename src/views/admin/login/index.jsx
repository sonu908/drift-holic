import { ArrowRightOutlined, LoadingOutlined, LockOutlined } from '@ant-design/icons';
import { CustomInput, PasswordInput } from '@/components/formik';
import { ADMIN_DASHBOARD, HOME } from '@/constants/routes';
import { Field, Form, Formik } from 'formik';
import { useDocumentTitle } from '@/hooks';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Redirect, useHistory, useLocation } from 'react-router-dom';
import { adminLoginSuccess, adminLogout } from '@/redux/actions/adminActions';
import { isApiEnabled } from '@/services/api';
import { isSessionValid, loginAdmin } from '@/services/adminAuthService';
import AuthLayout from '@/views/auth/AuthLayout';
import * as Yup from 'yup';

const MAX_ATTEMPTS = 5;
const LOCK_SECONDS = 30;

const LoginSchema = Yup.object().shape({
  adminId: Yup.string()
    .trim()
    .required('Admin ID is required.')
    .matches(/^\d{4,12}$/, 'Admin ID should be 4 to 12 digits.'),
  password: Yup.string()
    .required('Password is required.')
    .min(4, 'Password should be at least 4 characters.')
});

const AdminLogin = () => {
  useDocumentTitle('Admin Login');
  const session = useSelector((state) => state.adminAuth);
  const dispatch = useDispatch();
  const history = useHistory();
  const location = useLocation();
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState(0);
  const [now, setNow] = useState(Date.now());

  const isLocked = lockedUntil > now;

  // Keep the admin login out of search results.
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  // Clear an expired session so the form shows.
  useEffect(() => {
    if (session && !isSessionValid(session)) dispatch(adminLogout());
  }, []);

  useEffect(() => {
    if (!isLocked) return undefined;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [isLocked]);

  if (isSessionValid(session)) return <Redirect to={ADMIN_DASHBOARD} />;

  const onSubmit = async ({ adminId, password }, { setSubmitting, setFieldValue }) => {
    if (isLocked) return;
    setError('');
    try {
      const newSession = await loginAdmin(adminId.trim(), password);
      dispatch(adminLoginSuccess(newSession));
      const from = location.state?.from?.pathname;
      history.replace(from && from.startsWith('/admin') ? from : ADMIN_DASHBOARD);
    } catch (e) {
      const failed = attempts + 1;
      setFieldValue('password', '', false);
      if (failed >= MAX_ATTEMPTS) {
        setAttempts(0);
        setNow(Date.now());
        setLockedUntil(Date.now() + LOCK_SECONDS * 1000);
        setError(`Too many failed attempts. Try again in ${LOCK_SECONDS} seconds.`);
      } else {
        setAttempts(failed);
        setError(e.message);
      }
      setSubmitting(false);
    }
  };

  return (
    <main className="content admin-login">
      <AuthLayout
        title="Admin Login"
        subtitle="Sign in to manage products and inventory."
        footer={<Link to={HOME}>Back to store</Link>}
      >
        {!isApiEnabled && (
          <p className="admin-login-demo">
            <LockOutlined />
            Demo only: temporary credentials checked in the browser.
            Replace with secure, database-backed login before production.
          </p>
        )}
        {error && <p className="form-error" role="alert">{isLocked ? `Too many failed attempts. Try again in ${Math.ceil((lockedUntil - now) / 1000)}s.` : error}</p>}
        <Formik
          initialValues={{ adminId: '', password: '' }}
          validationSchema={LoginSchema}
          onSubmit={onSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="auth-form" noValidate>
              <Field
                disabled={isSubmitting || isLocked}
                name="adminId"
                type="text"
                inputMode="numeric"
                label="Admin ID"
                placeholder="Enter admin ID"
                autoComplete="username"
                component={CustomInput}
              />
              <Field
                disabled={isSubmitting || isLocked}
                name="password"
                label="Password"
                placeholder="Enter password"
                autoComplete="current-password"
                component={PasswordInput}
              />
              <button className="button button-cta button-block button-large" disabled={isSubmitting || isLocked} type="submit">
                {isSubmitting ? 'Signing In' : 'Sign In'}
                {isSubmitting ? <LoadingOutlined /> : <ArrowRightOutlined />}
              </button>
            </Form>
          )}
        </Formik>
      </AuthLayout>
    </main>
  );
};

export default AdminLogin;
