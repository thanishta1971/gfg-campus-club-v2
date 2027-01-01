import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// React Router keeps the scroll position when the page changes, so reset it on every route change.
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
