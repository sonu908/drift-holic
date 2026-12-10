import { ArrowIcon } from '@/components/common';
import categories, { categoryPath } from '@/constants/categories';
import React from 'react';
import { Link } from 'react-router-dom';

const CategoryGrid = () => (
  <div className="category-grid">
    {categories.map((cat) => (
      <Link key={cat.slug} className="category-card" to={categoryPath(cat.slug)}>
        <img className="category-card-img" src={cat.image} alt="" loading="lazy" />
        <span className="category-card-label">
          <span className="category-card-text">
            {(cat.labelLines || [cat.name]).map((line) => <span key={line}>{line}</span>)}
          </span>
          <ArrowIcon />
        </span>
      </Link>
    ))}
  </div>
);

export default CategoryGrid;
