import { useEffect } from 'react';

interface UseSamsungWarningProps {
  showToast?: (type: string, message: string) => void;
}

export const useSamsungWarning = ({ showToast }: UseSamsungWarningProps = {}) => {
  useEffect(() => {
    if (navigator.userAgent.match(/samsung/i)) {
      const warning = "Your browser (Samsung Internet) may not show this website's colors correctly in Dark Mode. Please choose 'light theme websites' or consider using Firefox, Microsoft Edge, or Google Chrome instead.";
      
      if (showToast) {
        showToast('warning', warning);
      } else {
        // Fallback to alert if toast is not available
        alert(warning);
      }
    }
  }, [showToast]);
};
