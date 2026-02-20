import { useState, useEffect } from 'react';

export default function useLocalStorage(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      if (item !== null) {
        return JSON.parse(item);
      }
      // Use function form of initialValue if provided (lazy)
      return typeof initialValue === 'function' ? initialValue() : initialValue;
    } catch (error) {
      // Fallback to provided initial value on error
      return typeof initialValue === 'function' ? initialValue() : initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (error) {
      // ignore storage errors
    }
  }, [key, state]);

  return [state, setState];
}
