import { useCallback, useState } from 'react';
import { toast } from 'react-toastify';
import api from '@/api';

interface ButtonState {
  isLoading: boolean;
  type: string;
  bg: string;
  text: string;
}

interface UseFormSubmitResult {
  buttonState: ButtonState;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => Promise<void>;
  notify: (type: 'success' | 'error' | 'info' | 'warning', message: string) => void;
}

export const useFormSubmit = (): UseFormSubmitResult => {
  const [buttonState, setButtonState] = useState<ButtonState>({
    isLoading: false,
    type: 'all',
    bg: 'white',
    text: 'black',
  });

  const notify = useCallback((type: 'success' | 'error' | 'info' | 'warning', message: string) => {
    toast[type](message, {
      position: 'top-center',
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: 'light',
    });
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    setButtonState({ isLoading: true, type: 'none', bg: 'grey', text: 'black' });
    notify('info', 'Please Wait...');
    
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await api.post('/submit.php', formData);
      
      if (response.data === 'Message sent successfully!') {
        notify('success', 'Message Sent Successfully!');
        form.reset();
        setButtonState({ isLoading: false, type: 'all', bg: 'white', text: 'black' });
      } else {
        notify('error', 'Failed to Send Message, Please Try Again');
        setButtonState({ isLoading: false, type: 'all', bg: 'white', text: 'black' });
      }
    } catch (error) {
      console.error('Form submission error:', error);
      notify('error', 'Server Error, Please Try Again');
      setButtonState({ isLoading: false, type: 'all', bg: 'white', text: 'black' });
    }
  }, [notify]);

  return {
    buttonState,
    handleSubmit,
    notify,
  };
};
