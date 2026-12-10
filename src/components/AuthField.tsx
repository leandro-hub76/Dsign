import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';

type Props = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  secure?: boolean;
  keyboardType?: TextInputProps['keyboardType'];
  error?: string;
};

export default function AuthField({
  label,
  value,
  onChangeText,
  placeholder,
  secure,
  keyboardType,
  error,
}: Props) {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, error && styles.inputError]}
        value={value}
        onChangeText={onChangeText}
        accessibilityLabel={label}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textMutedSoft}
        secureTextEntry={secure}
        keyboardType={keyboardType}
        autoCapitalize="none"
        autoCorrect={false}
      />
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
  field: { gap: theme.spacing.xs },
  label: {
    marginLeft: theme.spacing.xs,
    fontSize: theme.text.subtitle,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  input: {
    minHeight: 52,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.radius.full,
    fontSize: theme.text.subtitle,
    color: theme.colors.text,
    backgroundColor: theme.colors.field,
  },
  inputError: { borderWidth: 2, borderColor: theme.colors.error },
  error: { marginLeft: theme.spacing.xs, fontSize: theme.text.small, color: theme.colors.error },
});