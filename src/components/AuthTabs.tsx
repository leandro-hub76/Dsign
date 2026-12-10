import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Theme } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';

export type AuthMode = 'login' | 'register';

type Props = { mode: AuthMode; onChange: (mode: AuthMode) => void };

const tabs: { id: AuthMode; label: string }[] = [
  { id: 'login', label: 'Iniciar sesión' },
  { id: 'register', label: 'Registrarse' },
];

export default function AuthTabs({ mode, onChange }: Props) {
  const styles = useStyles(createStyles);
  return (
    <View style={styles.bar}>
      {tabs.map((tab) => (
        <Pressable
          key={tab.id}
          style={[styles.tab, tab.id === mode && styles.tabActive]}
          onPress={() => onChange(tab.id)}
          accessibilityRole="tab"
          accessibilityLabel={tab.label}
          accessibilityState={{ selected: tab.id === mode }}
        >
          <Text style={[styles.label, tab.id === mode && styles.labelActive]}>{tab.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
  bar: {
    flexDirection: 'row',
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.courseCard,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.full,
  },
  tabActive: { backgroundColor: theme.colors.segmentActive },
  label: { fontSize: theme.text.body, color: theme.colors.textMuted },
  labelActive: { color: theme.colors.onPrimary },
});