import PropType from 'prop-types';
import React from 'react';
import { Link } from 'react-router-dom';
import { Slashes } from './SectionHeader';

// Banner at the top of listing pages, with breadcrumbs and an optional image.
const PageHeader = ({
  title, subtitle, image, crumbs
}) => (
  <header className={`page-header ${image ? 'page-header-has-image' : ''}`}>
    <div className="page-header-text">
      {crumbs.length > 0 && (
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((crumb) => (
            <React.Fragment key={crumb.label}>
              <span aria-hidden="true">/</span>
              {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span>{crumb.label}</span>}
            </React.Fragment>
          ))}
        </nav>
      )}
      <h1 className="page-header-title">
        <Slashes />
        {title}
      </h1>
      {subtitle && <p className="page-header-subtitle">{subtitle}</p>}
    </div>
    {image && (
      <div className="page-header-media">
        <img src={image} alt="" />
      </div>
    )}
  </header>
);

PageHeader.defaultProps = {
  subtitle: '',
  image: '',
  crumbs: []
};

PageHeader.propTypes = {
  title: PropType.string.isRequired,
  subtitle: PropType.string,
  image: PropType.string,
  crumbs: PropType.arrayOf(PropType.shape({
    label: PropType.string,
    to: PropType.string
  }))
};

export default PageHeader;
