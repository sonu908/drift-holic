import { ArrowRightOutlined, LoadingOutlined } from '@ant-design/icons';
import { CustomInput } from '@/components/formik';
import { FORGOT_PASSWORD, SIGNUP } from '@/constants/routes';
import { Field, Form, Formik } from 'formik';
import { useDocumentTitle, useScrollTop } from '@/hooks';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { signIn } from '@/redux/actions/authActions';
import { setAuthenticating, setAuthStatus } from '@/redux/actions/miscActions';
import * as Yup from 'yup';
import AuthLayout from '../AuthLayout';

const SignInSchema = Yup.object().shape({
  email: Yup.string()
    .email('Email is not valid.')
    .required('Email is required.'),
  password: Yup.string()
    .required('Password is required.')
});

const SignIn = () => {
  const { authStatus, isAuthenticating } = useSelector((state) => ({
    authStatus: state.app.authStatus,
    isAuthenticating: state.app.isAuthenticating
  }));
  const dispatch = useDispatch();

  useScrollTop();
  useDocumentTitle('Sign In');

  useEffect(() => () => {
    dispatch(setAuthStatus(null));
    dispatch(setAuthenticating(false));
  }, []);

  if (authStatus?.success) {
    return (
      <div className="message-display">
        <LoadingOutlined className="message-display-icon" />
        <h2 className="message-display-title">{authStatus.message}</h2>
      </div>
    );
  }

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to track orders and check out faster."
      footer={(
        <>
          New to Drift Holic?
          <Link to={SIGNUP}>Create an account</Link>
        </>
      )}
    >
      {authStatus?.message && <p className="form-error">{authStatus.message}</p>}
      <Formik
        initialValues={{ email: '', password: '' }}
        validateOnChange
        validationSchema={SignInSchema}
        onSubmit={(form) => dispatch(signIn(form.email, form.password))}
      >
        {() => (
          <Form className="auth-form" noValidate>
            <Field
              disabled={isAuthenticating}
              name="email"
              type="email"
              label="Email"
              placeholder="you@example.com"
              autoComplete="email"
              component={CustomInput}
            />
            <Field
              disabled={isAuthenticating}
              name="password"
              type="password"
              label="Password"
              placeholder="Your password"
              autoComplete="current-password"
              component={CustomInput}
            />
            <Link className="auth-forgot" to={FORGOT_PASSWORD}>Forgot password?</Link>
            <button className="button button-cta button-block button-large" disabled={isAuthenticating} type="submit">
              {isAuthenticating ? 'Signing In' : 'Sign In'}
              {isAuthenticating ? <LoadingOutlined /> : <ArrowRightOutlined />}
            </button>
          </Form>
        )}
      </Formik>
      <p className="auth-note">Demo store: any email and password will sign you in.</p>
    </AuthLayout>
  );
};

export default SignIn;
