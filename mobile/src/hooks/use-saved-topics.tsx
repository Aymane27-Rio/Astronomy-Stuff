import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'cosmic-phenomena:saved-topics:v1';
type SavedTopicsContextValue = { saved: string[]; ready: boolean; toggle: (slug: string) => void };
const SavedTopicsContext = createContext<SavedTopicsContextValue | null>(null);

export function SavedTopicsProvider({ children }: React.PropsWithChildren) {
  const [saved, setSaved] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((value) => {
        if (!active || !value) return;
        const parsed: unknown = JSON.parse(value);
        if (Array.isArray(parsed) && parsed.every((slug) => typeof slug === 'string')) setSaved(parsed);
      })
      .catch(() => undefined)
      .finally(() => { if (active) setReady(true); });
    return () => { active = false; };
  }, []);

  const toggle = useCallback((slug: string) => {
    if (!ready) return;
    setSaved((current) => {
      const next = current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug];
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => undefined);
      return next;
    });
  }, [ready]);

  const value = useMemo(() => ({ saved, ready, toggle }), [saved, ready, toggle]);
  return <SavedTopicsContext.Provider value={value}>{children}</SavedTopicsContext.Provider>;
}

export function useSavedTopics() {
  const context = useContext(SavedTopicsContext);
  if (!context) throw new Error('useSavedTopics must be used inside SavedTopicsProvider');
  return context;
}
