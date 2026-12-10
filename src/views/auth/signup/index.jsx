import { ArrowRightOutlined, LoadingOutlined } from '@ant-design/icons';
import { CustomInput } from '@/components/formik';
import { SIGNIN } from '@/constants/routes';
import { Field, Form, Formik } from 'formik';
import { useDocumentTitle, useScrollTop } from '@/hooks';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { signUp } from '@/redux/actions/authActions';
import { setAuthenticating, setAuthStatus } from '@/redux/actions/miscActions';
import * as Yup from 'yup';
import AuthLayout from '../AuthLayout';

const SignUpSchema = Yup.object().shape({
  fullname: Yup.string()
    .required('Full name is required.')
    .min(4, 'Name should be at least 4 characters.'),
  email: Yup.string()
    .email('Email is not valid.')
    .required('Email is required.'),
  password: Yup.string()
    .required('Password is required.')
    .min(8, 'Password should be at least 8 characters.')
    .matches(/[A-Z\W]/, 'Password should contain at least 1 uppercase letter or symbol.')
});

const SignUp = () => {
  const { isAuthenticating, authStatus } = useSelector((state) => ({
    isAuthenticating: state.app.isAuthenticating,
    authStatus: state.app.authStatus
  }));
  const dispatch = useDispatch();

  useScrollTop();
  useDocumentTitle('Create Account');

  useEffect(() => () => {
    dispatch(setAuthStatus(null));
    dispatch(setAuthenticating(false));
  }, []);

  const onFormSubmit = (form) => {
    dispatch(signUp({
      fullname: form.fullname.trim(),
      email: form.email.trim().toLowerCase(),
      password: form.password.trim()
    }));
  };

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
      title="Join the Crew"
      subtitle="Create an account to save your wishlist and track orders."
      footer={(
        <>
          Already have an account?
          <Link to={SIGNIN}>Sign in</Link>
        </>
      )}
    >
      {authStatus?.message && <p className="form-error">{authStatus.message}</p>}
      <Formik
        initialValues={{ fullname: '', email: '', password: '' }}
        validateOnChange
        validationSchema={SignUpSchema}
        onSubmit={onFormSubmit}
      >
        {() => (
          <Form className="auth-form" noValidate>
            <Field
              disabled={isAuthenticating}
              name="fullname"
              type="text"
              label="Full Name"
              placeholder="Your name"
              autoComplete="name"
              component={CustomInput}
            />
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
              placeholder="At least 8 characters"
              autoComplete="new-password"
              component={CustomInput}
            />
            <button className="button button-cta button-block button-large" disabled={isAuthenticating} type="submit">
              {isAuthenticating ? 'Creating Account' : 'Create Account'}
              {isAuthenticating ? <LoadingOutlined /> : <ArrowRightOutlined />}
            </button>
          </Form>
        )}
      </Formik>
    </AuthLayout>
  );
};

export default SignUp;
