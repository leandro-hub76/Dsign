
import Ionicons from '@expo/vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useFocusEffect } from 'expo-router';
import Head from 'expo-router/head';
import { useCallback, useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AccountCard from '../components/AccountCard';
import SettingsSection from '../components/SettingsSection';
import { Theme } from '../constants/theme';
import { useStyles, useTheme, useThemeMode } from '../context/ThemeContext';
import {
  askNotificationPermission,
  cancelReminder,
  loadReminder,
  scheduleDailyReminder,
} from '../notifications/notifications';
import { clearSession } from '../storage/data';

const REMINDER_HOUR = 20;
const REMINDER_MINUTE = 0;
const PREFERENCES_KEY = 'dsign-settings-preferences';

type Preferences = {
  streakAlerts: boolean;
  newCourses: boolean;
};

const defaultPreferences: Preferences = {
  streakAlerts: true,
  newCourses: true,
};

export default function Settings() {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const { isDark, setMode } = useThemeMode();
  const [dailyReminder, setDailyReminder] = useState(false);
  const [streakAlerts, setStreakAlerts] = useState(true);
  const [newCourses, setNewCourses] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let active = true;

      async function fetchSettings() {
        try {
          const [reminder, saved] = await Promise.all([
            loadReminder(),
            AsyncStorage.getItem(PREFERENCES_KEY),
          ]);

          const preferences = saved
            ? { ...defaultPreferences, ...JSON.parse(saved) }
            : defaultPreferences;

          if (active) {
            setDailyReminder(reminder !== null);
            setStreakAlerts(preferences.streakAlerts);
            setNewCourses(preferences.newCourses);
          }
        } catch {
          Alert.alert('Error', 'No se pudieron cargar los ajustes.');
        }
      }

      fetchSettings();

      return () => {
        active = false;
      };
    }, [])
  );

  async function savePreferences(next: Partial<Preferences>) {
    const saved = await AsyncStorage.getItem(PREFERENCES_KEY);
    const current = saved
      ? { ...defaultPreferences, ...JSON.parse(saved) }
      : defaultPreferences;

    await AsyncStorage.setItem(
      PREFERENCES_KEY,
      JSON.stringify({ ...current, ...next })
    );
  }

  async function handleDailyReminder(value: boolean) {
    if (!value) {
      await cancelReminder();
      setDailyReminder(false);
      return;
    }

    const allowed = await askNotificationPermission();

    if (!allowed) {
      Alert.alert(
        'Notificaciones desactivadas',
        Platform.OS === 'web'
          ? 'Prueba esta función desde tu celular.'
          : 'Activa los permisos de notificaciones en los ajustes del celular.'
      );
      return;
    }

    const reminder = await scheduleDailyReminder(
      REMINDER_HOUR,
      REMINDER_MINUTE
    );

    setDailyReminder(reminder !== null);
  }

  function handleLogout() {
    Alert.alert('Cerrar sesión', '¿Seguro que quieres salir?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Cerrar sesión',
        style: 'destructive',
        onPress: async () => {
          await clearSession();
          router.replace('/Login');
        },
      },
    ]);
  }

  return (
    <SafeAreaView style={styles.screen}>
            <Head>
        <title>Configuración - Diseño</title>
        <meta
          name="description"
          content="Configura según tus preferencias" />
      </Head>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false} >
        <View style={styles.header}>
          <Pressable  style={styles.back}  onPress={() => router.back()}
  accessibilityRole="button" accessibilityLabel="Volver" hitSlop={8}><Ionicons name="chevron-back" size={18} color={theme.colors.text} accessible={false} />
</Pressable>
          <Text style={styles.title}>Configuración</Text>
        </View>

        <AccountCard />

        <SettingsSection
          title="CUENTA"
          rows={[
            {
              id: 'dsign',
              icon: 'sparkles-outline',
              label: 'Dsign',
              onPress: () => router.push('/SettingsDetail?section=about'),
            },
            {
              id: 'password',
              icon: 'key-outline',
              label: 'Cambiar contraseña',
              onPress: () => router.push('/SettingsDetail?section=password'),
            },
            {
              id: 'email',
              icon: 'mail-outline',
              label: 'Correo electrónico',
              onPress: () => router.push('/SettingsDetail?section=email'),
            },
          ]}
        />

        <SettingsSection
          title="NOTIFICACIONES"
          rows={[
            {
              id: 'daily',
              icon: 'notifications-outline',
              label: 'Recordatorio diario',
              switchValue: dailyReminder,
              onSwitchChange: handleDailyReminder,
            },
            {
              id: 'streak',
              icon: 'flame-outline',
              label: 'Alertas de racha',
              switchValue: streakAlerts,
              onSwitchChange: async (value) => {
                setStreakAlerts(value);
                await savePreferences({ streakAlerts: value });
              },
            },
            {
              id: 'courses',
              icon: 'albums-outline',
              label: 'Nuevos cursos',
              switchValue: newCourses,
              onSwitchChange: async (value) => {
                setNewCourses(value);
                await savePreferences({ newCourses: value });
              },
            },
          ]}
        />

        <SettingsSection
          title="PREFERENCIAS"
          rows={[
            {
              id: 'language',
              icon: 'globe-outline',
              label: 'Idioma',
              value: 'Español',
              onPress: () => router.push('/SettingsDetail?section=language'),
            },
            {
              id: 'darkMode',
              icon: 'moon-outline',
              label: 'Modo oscuro',
              switchValue: isDark,
              onSwitchChange: (value) => setMode(value ? 'dark' : 'light'),
            },
          ]}
        />

        <SettingsSection
          title="AYUDA Y SOPORTE"
          rows={[
            {
              id: 'help',
              icon: 'help-circle-outline',
              label: 'Centro de ayuda',
              onPress: () => router.push('/SettingsDetail?section=help'),
            },
            {
              id: 'report',
              icon: 'warning-outline',
              label: 'Reportar un problema',
              onPress: () => router.push('/SettingsDetail?section=report'),
            },
            {
              id: 'terms',
              icon: 'document-text-outline',
              label: 'Términos y condiciones',
              onPress: () => router.push('/SettingsDetail?section=terms'),
            },
            {
              id: 'privacy',
              icon: 'lock-closed-outline',
              label: 'Política de privacidad',
              onPress: () => router.push('/SettingsDetail?section=privacy'),
            },
          ]}
        />

<Pressable
  style={styles.logout}
  onPress={handleLogout}
  accessibilityRole="button"
  accessibilityLabel="Cerrar sesión">
  <Text style={styles.logoutText}>Cerrar sesión</Text>
</Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.xl,
    gap: theme.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  back: {
    width: 48,
    height: 48,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: theme.text.title,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  logout: {
    minHeight: 48,
    justifyContent: 'center',
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.md,
    alignItems: 'center',
    backgroundColor: theme.colors.danger,
  },
  logoutText: {
    fontSize: theme.text.body,
    fontWeight: 'bold',
    color: theme.colors.textMuted,
  },
});
