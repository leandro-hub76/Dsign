
import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import Head from 'expo-router/head';
import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';
import { LessonResult, loadResults } from '../storage/data';

const courseNames: Record<string, string> = {
  color: 'Color',
  uiux: 'UI/UX',
  brand: 'Marca y branding',
};

export default function Progress() {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const { course } = useLocalSearchParams<{ course?: string }>();
  const [results, setResults] = useState<LessonResult[]>([]);

  const title = courseNames[course ?? ''] ?? 'Mi progreso';

  const visibleResults = results.filter(
    (item) => !course || item.lessonId === course
  );

  const completed = visibleResults.length;
  const correct = visibleResults.reduce((sum, item) => sum + item.correct, 0);
  const total = visibleResults.reduce((sum, item) => sum + item.total, 0);
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

  useFocusEffect(
    useCallback(() => {
      let active = true;

      loadResults().then((saved) => {
        if (active) setResults(saved);
      });

      return () => {
        active = false;
      };
    }, [])
  );

  return (
    <SafeAreaView style={styles.screen}>
      <Head>
        <title>{title} - Dsign</title>
      </Head>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Pressable
            style={styles.back}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Volver"
          >
            <Ionicons name="chevron-back" size={18} color={theme.colors.text} accessible={false} />
          </Pressable>
          <Text style={styles.title}>{title}</Text>
        </View>

        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>RESUMEN DE APRENDIZAJE</Text>

          <View style={styles.metrics}>
            <View style={styles.metric}>
              <Text style={styles.metricValue}>{completed}</Text>
              <Text style={styles.metricLabel}>Intentos</Text>
            </View>

            <View style={styles.metric}>
              <Text style={styles.metricValue}>{accuracy}%</Text>
              <Text style={styles.metricLabel}>Aciertos</Text>
            </View>

            <View style={styles.metric}>
              <Text style={styles.metricValue}>{correct}/{total}</Text>
              <Text style={styles.metricLabel}>Respuestas</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Actividad reciente</Text>

        {visibleResults.length > 0 ? (
          visibleResults.map((item) => (
            <View key={item.id} style={styles.result}>
              <View style={styles.resultIcon}>
                <Ionicons
                  name="book-outline"
                  size={20}
                  color={theme.colors.primary}
                />
              </View>

              <View style={styles.resultInfo}>
                <Text style={styles.resultTitle}>
                  Lección de {courseNames[item.lessonId] ?? item.lessonId}
                </Text>
                <Text style={styles.resultDate}>{item.date}</Text>
              </View>

              <Text style={styles.resultScore}>
                {item.correct}/{item.total}
              </Text>
            </View>
          ))
        ) : (
          <View style={styles.empty}>
            <Ionicons
              name="school-outline"
              size={32}
              color={theme.colors.textSecondary}
            />
            <Text style={styles.emptyTitle}>Todavía no hay actividad</Text>
            <Text style={styles.emptyText}>
              Completa una lección para ver aquí tus resultados.
            </Text>

            <Pressable
              style={styles.button}
              onPress={() => router.push('/(tabs)/explore')}
              accessibilityRole="button"
              accessibilityLabel="Explorar cursos"
            >
              <Text style={styles.buttonText}>Explorar cursos</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.xl,
    gap: theme.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  back: {
    width: 48,
    height: 48,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: theme.text.title,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  summary: {
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.courseCard,
    gap: theme.spacing.md,
  },
  summaryTitle: {
    fontSize: theme.text.caption,
    fontWeight: 'bold',
    color: theme.colors.textMuted,
  },
  metrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metric: {
    alignItems: 'center',
    gap: 4,
  },
  metricValue: {
    fontSize: theme.text.title,
    fontWeight: 'bold',
    color: theme.colors.textMuted,
  },
  metricLabel: {
    fontSize: theme.text.caption,
    color: theme.colors.textMuted,
  },
  sectionTitle: {
    fontSize: theme.text.subtitle,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  result: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.card,
  },
  resultIcon: {
    width: 40,
    height: 40,
    borderRadius: theme.radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.track,
  },
  resultInfo: {
    flex: 1,
    gap: 2,
  },
  resultTitle: {
    fontSize: theme.text.body,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  resultDate: {
    fontSize: theme.text.caption,
    color: theme.colors.textSecondary,
  },
  resultScore: {
    fontSize: theme.text.body,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  empty: {
    alignItems: 'center',
    padding: theme.spacing.xl,
    gap: theme.spacing.sm,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.card,
  },
  emptyTitle: {
    fontSize: theme.text.subtitle,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: theme.text.body,
    color: theme.colors.textSecondary,
  },
  button: {
    minHeight: 48,
    justifyContent: 'center',
    marginTop: theme.spacing.sm,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  buttonText: {
    color: theme.colors.onPrimary,
    fontWeight: 'bold',
  },
});
