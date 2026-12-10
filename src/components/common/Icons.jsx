import React from 'react';

// Small custom icons that @ant-design/icons does not provide.
// They inherit size and colour from the surrounding text (1em / currentColor).

const svgProps = {
  width: '1em',
  height: '1em',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false
};

export const TruckIcon = () => (
  <svg {...svgProps}>
    <path d="M1.5 5.5h12v10h-12z" />
    <path d="M13.5 9h4.2l3.3 3.4v3.1h-7.5z" />
    <circle cx="5.5" cy="17.5" r="2" />
    <circle cx="17" cy="17.5" r="2" />
    <path d="M4 8.5h5M4 11.5h3" />
  </svg>
);

export const ShieldCheckIcon = () => (
  <svg {...svgProps}>
    <path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z" />
    <path d="M8.5 12l2.5 2.5 4.5-5" />
  </svg>
);

export const ArrowIcon = () => (
  <svg {...svgProps} strokeWidth={2.4}>
    <path d="M4 12h15M13.5 6l6 6-6 6" />
  </svg>
);
