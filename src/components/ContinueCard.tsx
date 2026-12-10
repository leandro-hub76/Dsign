import { StyleSheet, Text, View } from 'react-native';
import { Theme } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';
import Button from './Button';

type Props = {
  symbol: string;
  number: number;
  topic: string;
  title: string;
  minutes: number;
  buttonLabel?: string;
  onContinue: () => void;
};

export default function ContinueCard({
  symbol,
  number,
  topic,
  title,
  minutes,
  buttonLabel = 'Continuar lección',
  onContinue,
}: Props) {
  const styles = useStyles(createStyles);
  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.icon}>
          <Text style={styles.symbol}>{symbol}</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.meta}>
            Lección {number} · {topic}
          </Text>
          <Text style={styles.title}>{title}</Text>
        </View>
        <Text style={styles.time}>~{minutes} min</Text>
      </View>

      <Button label={buttonLabel} onPress={onContinue} />
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
  card: {
    gap: theme.spacing.md,
    padding: theme.spacing.md,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.card,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
  },
  top: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm },
  icon: {
    width: 48,
    height: 48,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.courseCard,
    justifyContent: 'center',
    alignItems: 'center',
  },
  symbol: { fontSize: theme.text.subtitle, color: theme.colors.textMuted },
  info: { flex: 1, gap: 2 },
  meta: { fontSize: theme.text.caption, color: theme.colors.textSecondary },
  title: { fontSize: theme.text.subtitle, fontWeight: 'bold', color: theme.colors.text },
  time: {
    alignSelf: 'flex-start',
    fontSize: theme.text.caption,
    color: theme.colors.textSecondary,
  },
});