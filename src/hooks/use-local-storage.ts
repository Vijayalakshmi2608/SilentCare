'use client';

import { useState, useEffect, useMemo } from 'react';

// Custom hook for persisting state in local storage
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  // Memoize the initialValue to prevent re-renders if it's an object or array
  const memoizedInitialValue = useMemo(() => initialValue, []);

  // Initialize state with a function to read from local storage only on the client
  const [storedValue, setStoredValue] = useState<T>(() => {
    // This part runs only once on the client during initial hydration
    if (typeof window === 'undefined') {
      return memoizedInitialValue;
    }
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : memoizedInitialValue;
    } catch (error) {
      console.error(`Error reading localStorage key “${key}”:`, error);
      return memoizedInitialValue;
    }
  });

  // useEffect to update local storage when storedValue changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(key, JSON.stringify(storedValue));
      } catch (error) {
        console.error(`Error writing to localStorage key “${key}”:`, error);
      }
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
