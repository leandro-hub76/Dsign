import Ionicons from '@expo/vector-icons/Ionicons';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';
import { loadSession, User } from '../storage/data';

export default function AccountCard() {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const [user, setUser] = useState<User | null>(null);

  useFocusEffect(
    useCallback(() => {
      async function fetchUser() {
        const session = await loadSession();
        setUser(session);
      }

      fetchUser();
    }, [])
  );

  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Ionicons
          name="person"
          size={28}
          color={theme.colors.textMuted}
          accessible={false} />
      </View>

      <View style={styles.info}>
        <Text style={styles.name}>
          {user?.username ?? 'Usuario'}
        </Text>

        <Text style={styles.email}>
          {user?.email ?? ''}
        </Text>
      </View>

      <Pressable
        accessible={false}
        disabled
        style={styles.edit} >
        <Ionicons
          name="create-outline"
          size={20}
          color={theme.colors.text} />
      </Pressable>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    padding: theme.spacing.sm,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.card,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.courseCard,
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: theme.text.body,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  email: {
    fontSize: theme.text.caption,
    color: theme.colors.textSecondary,
  },
  edit: {
    padding: 4,
  },
});