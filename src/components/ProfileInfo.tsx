import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';
import { loadResults, loadSession, User } from '../storage/data';
import { getSummary } from '../storage/progress';

export default function ProfileInfo() {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const [user, setUser] = useState<User | null>(null);
  const [level, setLevel] = useState(1);

  useFocusEffect(
    useCallback(() => {
      async function fetchUser() {
        const session = await loadSession();
        setUser(session);
        // Mismo cálculo de nivel que usa Inicio
        setLevel(getSummary(await loadResults()).level);
      }
      fetchUser();
    }, [])
  );

  return (
    <View style={styles.info}>
      <View style={styles.avatar}>
        <Ionicons name="person" size={32} color={theme.colors.textMuted} />
      </View>

      <View style={styles.tags}>
        <View style={styles.tag}>
          <Text style={styles.tagText}>{user ? user.username.toUpperCase() : ''}</Text>
        </View>
        <View style={styles.tag}>
          <Text style={styles.tagText}>NIVEL {level}</Text>
        </View>
      </View>

      <Pressable
        style={styles.settings}
        onPress={() => router.push('/Settings')}
        accessibilityRole="button"
        accessibilityLabel="Abrir configuración"
      >
        <Ionicons name="settings-outline" size={20} color={theme.colors.textMuted} />
      </Pressable>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
  info: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.lg },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tags: { flex: 1, alignItems: 'flex-start', gap: 4 },
  tag: {
    paddingVertical: 4,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.pill,
  },
  tagText: { fontSize: theme.text.caption, color: theme.colors.textMuted },
  settings: {
    width: 48,
    height: 48,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.courseCard,
    justifyContent: 'center',
    alignItems: 'center',
  },
});