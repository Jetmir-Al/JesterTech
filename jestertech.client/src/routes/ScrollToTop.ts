import { useLocation } from 'react-router';
import { useLayoutEffect } from 'react';

export default function ScrollToTop() {
  const { pathname, search } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, search]);
  return null;
}   