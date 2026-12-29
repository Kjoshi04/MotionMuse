import { useEffect } from 'react';

export function useMediaProtection() {
  useEffect(() => {
    const blockMediaContextMenu = event => {
      const target = event.target;
      if (target instanceof Element && target.closest('img, video')) event.preventDefault();
    };
    document.addEventListener('contextmenu', blockMediaContextMenu);
    return () => document.removeEventListener('contextmenu', blockMediaContextMenu);
  }, []);
}
