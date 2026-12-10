
import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';
import { Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  value: number;
  unit: string;
  label: string;
};

export default function StatBox({ icon, value, unit, label }: Props) {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  return (
    <View style={styles.box}>
      <View style={styles.top}>
        <Ionicons name={icon} size={18} color={theme.colors.primary} />
        <Text style={styles.value}>{value}</Text>
        <Text style={styles.unit}>{unit}</Text>
      </View>

      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
  box: {
    flex: 1,
    minHeight: 82,
    gap: theme.spacing.xs,
    padding: theme.spacing.sm,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.card,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
  },

  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 5,
  },

  value: {
    fontSize: theme.text.title,
    fontWeight: 'bold',
    color: theme.colors.text,
  },

  unit: {
    fontSize: theme.text.small,
    fontWeight: '600',
    color: theme.colors.textSecondary,
  },

  label: {
    fontSize: theme.text.caption,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 0.5,
    color: theme.colors.primary,
  },
});
