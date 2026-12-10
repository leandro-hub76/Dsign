
import { Pressable, StyleSheet, Text } from 'react-native';
import { Theme } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';

type Props = {
  label: string;
  onPress: () => void;
};

export default function Button({ label, onPress }: Props) {
  const styles = useStyles(createStyles);
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
  button: {
    minHeight: 50,
    backgroundColor: theme.colors.primary,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  pressed: {
    backgroundColor: theme.colors.text,
    borderColor: theme.colors.text,
    transform: [{ scale: 0.98 }],
  },
  label: {
    fontSize: theme.text.body,
    fontWeight: 'bold',
    color: theme.colors.onPrimary,
    letterSpacing: 0.2,
  },
});
