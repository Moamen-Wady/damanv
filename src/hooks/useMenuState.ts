import { useCallback } from 'react';

interface UseMenuStateResult {
  isMobileMenuOpen: boolean;
  toggleMenu: () => void;
  openMenu: () => void;
  closeMenu: () => void;
}

export const useMenuState = (initialState: boolean = false): UseMenuStateResult => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useCallback(() => {
    // We'll use state in the component instead of direct DOM manipulation
    return initialState;
  }, [initialState]);

  const toggleMenu = useCallback(() => {
    setIsMobileMenuOpen(prev => !prev);
  }, [setIsMobileMenuOpen]);

  const openMenu = useCallback(() => {
    setIsMobileMenuOpen(true);
  }, [setIsMobileMenuOpen]);

  const closeMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, [setIsMobileMenuOpen]);

  return {
    isMobileMenuOpen,
    toggleMenu,
    openMenu,
    closeMenu,
  };
};

// Legacy functions for backward compatibility - will be removed after migration
export const menuh = () => {
  const hb = document.getElementById('hide');
  const vb = document.getElementById('view');
  const mobul = document.getElementById('mobul');
  
  if (hb) hb.style.display = 'none';
  if (vb) vb.style.display = 'block';
  if (mobul) mobul.style.display = 'none';
};

export const menuv = () => {
  const hb = document.getElementById('hide');
  const vb = document.getElementById('view');
  const mobul = document.getElementById('mobul');
  
  if (hb) hb.style.display = 'block';
  if (vb) vb.style.display = 'none';
  if (mobul) mobul.style.display = 'block';
};
