import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';
import { Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';

const ranks = [
  { id: '1', label: 'COLOR', unlocked: true },
  { id: '2', label: 'TIPO', unlocked: true },
  { id: '3', label: 'UX-UI', unlocked: true },
  { id: '4', label: 'SOON', unlocked: false },
  { id: '5', label: 'SOON', unlocked: false },
  { id: '6', label: 'SOON', unlocked: false },
];

export default function RankProgress() {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  return (
    <View style={styles.card}>
      <Text style={styles.title}>PROGRESION DE RANGO</Text>

      <View style={styles.row}>
        {ranks.map((rank) => (
          <View
            key={rank.id}
            style={styles.rank}
            accessible
            accessibilityLabel={`${rank.label}, ${rank.unlocked ? 'desbloqueado' : 'bloqueado'}`}
          >
            <Ionicons
              name="shield"
              size={32}
              color={rank.unlocked ? theme.colors.gold : theme.colors.locked}
            />
            <Text style={styles.label}>{rank.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
  card: {
    gap: theme.spacing.md,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.card,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
  },
  title: { fontSize: theme.text.caption, fontWeight: 'bold', color: theme.colors.text },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: theme.spacing.sm,
  },
  rank: { alignItems: 'center', gap: theme.spacing.xs },
  label: { fontSize: theme.text.caption, fontWeight: 'bold', color: theme.colors.text },
});