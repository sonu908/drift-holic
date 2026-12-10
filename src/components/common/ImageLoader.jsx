import { LoadingOutlined } from '@ant-design/icons';
import PropType from 'prop-types';
import React, { useState } from 'react';

// Remembers which images already loaded so revisits render without a spinner.
const loadedImages = {};

const ImageLoader = ({ src, alt, className }) => {
  const [loaded, setLoaded] = useState(!!loadedImages[src]);

  const onLoad = () => {
    loadedImages[src] = true;
    setLoaded(true);
  };

  return (
    <>
      {!loaded && <LoadingOutlined className="image-loader-spinner" />}
      <img
        alt={alt}
        className={`${className} ${loaded ? 'is-img-loaded' : 'is-img-loading'}`}
        onLoad={onLoad}
        onError={onLoad}
        src={src}
      />
    </>
  );
};

ImageLoader.defaultProps = {
  className: 'image-loader',
  alt: ''
};

ImageLoader.propTypes = {
  src: PropType.string.isRequired,
  alt: PropType.string,
  className: PropType.string
};

export default ImageLoader;
