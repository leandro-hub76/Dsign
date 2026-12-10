
import Ionicons from '@expo/vector-icons/Ionicons';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';
import { calculateStreak, loadResults } from '../storage/data';

const hearts = [1, 2, 3, 4, 5];

export default function Header() {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const [streak, setStreak] = useState(0);

  useFocusEffect(
    useCallback(() => {
      async function fetchStreak() {
        const results = await loadResults();
        setStreak(calculateStreak(results));
      }

      fetchStreak();
    }, [])
  );

  return (
    <View style={styles.header}>
      <Image
        source={require('../../assets/images/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <View style={styles.stats}>
        <View
          style={styles.pill}
          accessible
          accessibilityLabel={`Racha de ${streak} ${streak === 1 ? 'día' : 'días'}`}
        >
          <Ionicons name="water" size={20} color={theme.colors.textMuted} />
          <Text style={styles.pillNumber}>{streak}</Text>
        </View>

        <View
          style={styles.pill}
          accessible
          accessibilityLabel={`Vidas: ${hearts.length}`}
        >
          {hearts.map((heart) => (
            <Ionicons
              key={heart}
              name="heart"
              size={16}
              color={theme.colors.textMuted}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  logo: {
    width: 58,
    height: 58,
  },
  stats: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    minHeight: 36,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.courseCard,
  },
  pillNumber: {
    fontSize: theme.text.title,
    fontWeight: 'bold',
    color: theme.colors.textMuted,
  },
});
