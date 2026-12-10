import categories, { categoryPath } from '@/constants/categories';
import { SHOP } from '@/constants/routes';
import PropType from 'prop-types';
import React from 'react';
import { Link } from 'react-router-dom';

const CategoryChips = ({ active }) => (
  <nav className="chips" aria-label="Categories">
    <Link className={`chip ${!active ? 'is-active' : ''}`} to={SHOP}>All</Link>
    {categories.map((cat) => (
      <Link
        key={cat.slug}
        className={`chip ${active === cat.slug ? 'is-active' : ''}`}
        to={categoryPath(cat.slug)}
      >
        {cat.name}
      </Link>
    ))}
  </nav>
);

CategoryChips.defaultProps = {
  active: ''
};

CategoryChips.propTypes = {
  active: PropType.string
};

export default CategoryChips;
