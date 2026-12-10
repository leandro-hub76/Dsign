import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';
import { Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';

const diamonds = [0, 1, 2, 3, 4];

type Props = { level: number; filled: number };

export default function LevelCard({ level, filled }: Props) {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  return (
    <View style={styles.card}>
      <Ionicons name="shield" size={44} color={theme.colors.sand} />
      <View style={styles.info}>
        <Text style={styles.level}>Nivel {level}</Text>
        <View style={styles.diamonds}>
          {diamonds.map((index) => (
            <Ionicons
              key={index}
              name="diamond"
              size={12}
              color={index < filled ? theme.colors.textMuted : theme.colors.primarySoft}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.xl,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.courseCard,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
  },
  info: { gap: theme.spacing.xs },
  level: { fontSize: theme.text.subtitle, color: theme.colors.textMutedSoft },
  diamonds: { flexDirection: 'row', gap: 4 },
});