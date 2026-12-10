import PropType from 'prop-types';
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowIcon } from './Icons';

export const Slashes = () => (
  <span className="slashes" aria-hidden="true">
    <i />
    <i />
    <i />
  </span>
);

const SectionHeader = ({
  title, linkTo, linkLabel, as: Heading
}) => (
  <div className="section-header">
    <Heading className="section-title">
      <Slashes />
      {title}
    </Heading>
    {linkTo && (
      <Link className="section-link" to={linkTo}>
        {linkLabel}
        <ArrowIcon />
      </Link>
    )}
  </div>
);

SectionHeader.defaultProps = {
  linkTo: '',
  linkLabel: 'View All',
  as: 'h2'
};

SectionHeader.propTypes = {
  title: PropType.string.isRequired,
  linkTo: PropType.string,
  linkLabel: PropType.string,
  as: PropType.string
};

export default SectionHeader;
