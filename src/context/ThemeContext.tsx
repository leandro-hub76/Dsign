import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useColorScheme } from 'react-native';
import { darkTheme, lightTheme, Theme } from '../constants/theme';

// 'system' sigue la configuración del celular; 'light' y 'dark' la fuerzan
export type ThemeMode = 'system' | 'light' | 'dark';

const STORAGE_KEY = 'dsign-theme-mode';

type ThemeContextValue = {
  theme: Theme;
  isDark: boolean;
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: lightTheme,
  isDark: false,
  mode: 'system',
  setMode: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>('system');
  const [loaded, setLoaded] = useState(false);

  // Se lee la preferencia guardada una sola vez al abrir la app
  useEffect(() => {
    async function fetchMode() {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved === 'light' || saved === 'dark' || saved === 'system') {
          setModeState(saved);
        }
      } catch {
        // Sin preferencia guardada: se sigue el sistema
      }
      setLoaded(true);
    }

    fetchMode();
  }, []);

  const setMode = useCallback((next: ThemeMode) => {
    setModeState(next);
    AsyncStorage.setItem(STORAGE_KEY, next).catch(() => {});
  }, []);

  const isDark = mode === 'system' ? systemScheme === 'dark' : mode === 'dark';

  const value = useMemo(
    () => ({ theme: isDark ? darkTheme : lightTheme, isDark, mode, setMode }),
    [isDark, mode, setMode]
  );

  // Evita un destello del tema equivocado mientras se lee la preferencia
  if (!loaded) return null;

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  return useContext(ThemeContext).theme;
}

export function useThemeMode() {
  const { isDark, mode, setMode } = useContext(ThemeContext);
  return { isDark, mode, setMode };
}

// Crea los estilos del componente con los colores del tema activo
export function useStyles<T>(createStyles: (theme: Theme) => T): T {
  const theme = useTheme();
  return useMemo(() => createStyles(theme), [createStyles, theme]);
}
