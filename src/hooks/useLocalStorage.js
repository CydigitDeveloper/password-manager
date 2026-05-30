import { useState, useEffect } from 'react';
import { encryptData, decryptData } from '../utils/encryption';

/**
 * localStorage ile senkronize state hook'u
 * Verileri şifreleyerek saklar
 * @param {string} key - localStorage anahtarı
 * @param {any} initialValue - Başlangıç değeri
 * @returns {[any, function]} [value, setValue]
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        const decrypted = decryptData(item);
        return decrypted !== null ? decrypted : initialValue;
      }
      return initialValue;
    } catch (error) {
      console.error('localStorage okuma hatası:', error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      const encrypted = encryptData(storedValue);
      window.localStorage.setItem(key, encrypted);
    } catch (error) {
      console.error('localStorage yazma hatası:', error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
