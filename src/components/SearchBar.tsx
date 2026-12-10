import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, TextInput, View } from 'react-native';
import { Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';

type Props = { value: string; onChange: (text: string) => void };

export default function SearchBar({ value, onChange }: Props) {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  return (
    <View style={styles.bar}>
      <Ionicons name="search" size={16} color={theme.colors.text} />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChange}
        placeholder="Buscar cursos, lecciones..."
        placeholderTextColor={theme.colors.textSecondary}
        accessibilityLabel="Buscar cursos y lecciones"
        accessibilityRole="search"
      />
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    minHeight: 48,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.card,
  },
  input: { flex: 1, fontSize: theme.text.body, color: theme.colors.text },
});