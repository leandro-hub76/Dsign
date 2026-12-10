
import { StyleSheet, Text, View } from 'react-native';
import { Theme } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';

const letters = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

type Props = {
  activity: boolean[];
};

export default function WeekCard({ activity }: Props) {
  const styles = useStyles(createStyles);
  const practicedDays = activity.filter(Boolean).length;

  return (
    <View style={styles.card}>
      <View style={styles.heading}>
        <Text style={styles.title}>TU ACTIVIDAD SEMANAL</Text>
        <Text style={styles.subtitle}>
          Días en los que has practicado
        </Text>
      </View>

      <View
        style={styles.row}
        accessible
        accessibilityLabel={`Esta semana practicaste ${practicedDays} de 7 días`}
      >
        {letters.map((letter, index) => (
          <View key={index} style={styles.day}>
            <View
              style={[
                styles.chip,
                activity[index] && styles.chipActive,
              ]}
            >
              <Text
                maxFontSizeMultiplier={1.3}
                style={[
                  styles.chipText,
                  activity[index] && styles.chipTextActive,
                ]}
              >
                {letter}
              </Text>
            </View>

            <View
              style={[
                styles.dot,
                activity[index] && styles.dotActive,
              ]}
            />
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
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
  },

  heading: {
    gap: 3,
  },

  title: {
    fontSize: theme.text.body,
    fontWeight: 'bold',
    color: theme.colors.text,
  },

  subtitle: {
    fontSize: theme.text.caption,
    color: theme.colors.textSecondary,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  day: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },

  chip: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.track,
    borderWidth: 1,
    borderColor: theme.colors.primarySoft,
  },

  chipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },

  chipText: {
    fontSize: theme.text.small,
    fontWeight: 'bold',
    color: theme.colors.textSecondary,
  },

  chipTextActive: {
    color: theme.colors.onPrimary,
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'transparent',
  },

  dotActive: {
    backgroundColor: theme.colors.primary,
  },
});
