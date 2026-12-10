import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';
import { Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';

type Benefit = {
  id: string;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
};

const benefitRows: Benefit[][] = [
  [
    { id: 'courses', title: 'Cursos ilimitados', description: 'Acceso a +200 lecciones', icon: 'albums-outline' },
    { id: 'ads', title: 'Sin anuncios', description: 'Experiencia limpia', icon: 'ban-outline' },
  ],
  [
    { id: 'challenges', title: 'Retos ilimitados', description: 'Practicar sin límite', icon: 'lock-open-outline' },
    { id: 'progress', title: 'Progreso detallado', description: 'Estadísticas detalladas', icon: 'reload-outline' },
  ],
];

export default function SubscriptionBenefits() {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  return (
    <View style={styles.grid}>
      {benefitRows.map((row, index) => (
        <View key={index} style={styles.row}>
          {row.map((benefit) => (
            <View key={benefit.id} style={styles.card}>
              <Ionicons name={benefit.icon} size={theme.text.display} color={theme.colors.text} />
              <Text style={styles.title}>{benefit.title}</Text>
              <Text style={styles.description}>{benefit.description}</Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
  grid: { gap: theme.spacing.md },
  row: { flexDirection: 'row', gap: theme.spacing.md },
  card: {
    flex: 1,
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    paddingVertical: theme.spacing.xl,
    paddingHorizontal: theme.spacing.md,
    alignItems: 'center',
    gap: theme.spacing.xs,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
  },
  title: { fontSize: theme.text.body, fontWeight: 'bold', color: theme.colors.text },
  description: { fontSize: theme.text.caption, color: theme.colors.primary },
});