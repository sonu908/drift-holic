import { HOME, SHOP } from '@/constants/routes';
import { useDocumentTitle, useScrollTop } from '@/hooks';
import React from 'react';
import { Link } from 'react-router-dom';

const PageNotFound = () => {
  useScrollTop();
  useDocumentTitle('Page Not Found');

  return (
    <div className="page-not-found">
      <span className="page-not-found-code">404</span>
      <h1>Off the track!</h1>
      <p>The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <div className="page-not-found-actions">
        <Link className="button button-cta" to={HOME}>Back to Home</Link>
        <Link className="button button-outline" to={SHOP}>Browse Shop</Link>
      </div>
    </div>
  );
};

export default PageNotFound;
