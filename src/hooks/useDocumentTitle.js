import { SITE_NAME } from '@/constants/site';
import { useLayoutEffect } from 'react';

const useDocumentTitle = (title) => {
  useLayoutEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Premium RC Cars, Crawlers & Parts`;
  }, [title]);
};

export default useDocumentTitle;
