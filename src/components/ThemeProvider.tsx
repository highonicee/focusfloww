import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import themes from '../../public/themes.json';
import '../styles/lovable-themes.css';

interface Theme {
  id: string;
  name: string;
  type: string;
  css_class: string;
  preview?: string;
  gradient_preview?: string;
  notes?: string;
}

interface ThemeContextType {
  themeId: string;
  setThemeId: (id: string) => void;
  theme: Theme;
}

const ThemeContext = createContext<ThemeContextType>({
  themeId: 'aura-twilight',
  setThemeId: () => {},
  theme: themes[0] as Theme
});

export function useTheme() {
  return useContext(ThemeContext);
}

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [themeId, setThemeId] = useState(() => 
    localStorage.getItem('lovable_theme') || 'aura-twilight'
  );

  useEffect(() => {
    localStorage.setItem('lovable_theme', themeId);
  }, [themeId]);

  const theme = themes.find(t => t.id === themeId) || themes[0] as Theme;

  return (
    <ThemeContext.Provider value={{ themeId, setThemeId, theme }}>
      <div className={`theme-root ${theme.css_class}`} data-theme={themeId}>
        <div className="theme-overlay">{children}</div>
      </div>
    </ThemeContext.Provider>
  );
}