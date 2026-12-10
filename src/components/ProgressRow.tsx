import Ionicons from '@expo/vector-icons/Ionicons';
import { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';

type Props = {
  name: string;
  progress: number;
  icon: ReactNode;
  onPress?: () => void;
};

export default function ProgressRow({ name, progress, icon, onPress }: Props) {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${name}, ${progress}% de aciertos`}
      accessibilityHint="Abre el detalle de tu progreso en este curso"
    >
      <View style={styles.icon}>{icon}</View>

      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${progress}%` }]} />
        </View>
      </View>

      <Ionicons
        name="chevron-forward"
        size={16}
        color={theme.colors.sand}
        accessible={false}
      />
    </Pressable>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.lg,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.courseCard,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
  },
  icon: { width: 56, alignItems: 'center' },
  info: { flex: 1, gap: theme.spacing.sm },
  name: { fontSize: theme.text.body, color: theme.colors.sand },
  track: { height: 6, borderRadius: 3, backgroundColor: theme.colors.progressTrack },
  fill: { height: 6, borderRadius: 3, backgroundColor: theme.colors.progressFill },
});