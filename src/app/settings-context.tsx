import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { DEFAULT_SETTINGS, getSettings, type AppSettings } from '../services/settings';

const SettingsContext = createContext<AppSettings>(DEFAULT_SETTINGS);

/** Live settings from IndexedDB; also applies theme/board/motion to <html>. */
export function SettingsProvider({ children }: { children: ReactNode }) {
  const settings = useLiveQuery(() => getSettings(), [], DEFAULT_SETTINGS);
  useEffect(() => {
    const el = document.documentElement;
    el.dataset.theme = settings.theme;
    el.dataset.board = settings.boardTheme;
    el.dataset.motion = settings.animations ? 'full' : 'reduced';
  }, [settings.theme, settings.boardTheme, settings.animations]);
  return <SettingsContext.Provider value={settings}>{children}</SettingsContext.Provider>;
}

export function useSettings(): AppSettings {
  return useContext(SettingsContext);
}
