
import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import Head from 'expo-router/head';
import ContinueCard from '../../components/ContinueCard';
import Header from '../../components/Header';
import LevelCard from '../../components/LevelCard';
import ProgressRow from '../../components/ProgressRow';
import StatBox from '../../components/StatBox';
import WeekCard from '../../components/WeekCard';
import { lessons } from '../../storage/lessons';
import { Theme } from '../../constants/theme';
import { useStyles, useTheme } from '../../context/ThemeContext';
import {
  hasSeenOnboarding,
  LessonResult,
  loadResults,
  loadSession,
  User,
} from '../../storage/data';
import { getSummary } from '../../storage/progress';

const enter = (index: number) =>
  FadeInDown.delay(index * 100).duration(450);

type Stat = {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  value: number;
  unit: string;
  label: string;
};

export default function Home() {
  const theme = useTheme();
  const styles = useStyles(createStyles);

  const [user, setUser] = useState<User | null>(null);
  const [results, setResults] = useState<LessonResult[]>([]);

  const summary = getSummary(results);

  // La lección que se anuncia es la misma que abre /lesson
  const lastLessonId = results[0]?.lessonId;
  const nextLesson =
    lessons.find((lesson) => lesson.id === lastLessonId) ?? lessons[0];
  const hasStarted = results.length > 0;

  const stats: Stat[] = [
    {
      id: 'streak',
      icon: 'flame',
      value: summary.streak,
      unit: summary.streak === 1 ? 'día' : 'días',
      label: 'RACHA',
    },
    {
      id: 'today',
      icon: 'flash',
      value: summary.xpToday,
      unit: 'XP',
      label: 'HOY',
    },
    {
      id: 'month',
      icon: 'book',
      value: summary.monthLessons,
      unit: 'lec.',
      label: 'ESTE MES',
    },
  ];

  const handleContinue = () => {
    router.push('/lesson');
  };

  useFocusEffect(
    useCallback(() => {
      async function fetchUser() {
        const session = await loadSession();

        if (session === null) {
          // Primera vez: onboarding. Después: directo a Login
          const seen = await hasSeenOnboarding();
          router.replace(seen ? '/Login' : '/onboarding');
          return;
        }

        setUser(session);
        setResults(await loadResults());
      }

      fetchUser();
    }, [])
  );

  return (
    <SafeAreaView
      style={styles.screen}
      edges={['top']}
    >
      <Head>
  <title>Inicio - Aprende Diseño UI/UX y Tipografía</title>
  <meta
    name="description"
    content="Continúa tus lecciones de diseño, color, tipografía y branding. Revisa tu racha diaria y progreso." />
</Head>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false} >
        <Animated.View entering={enter(0)}>
          <Header />
        </Animated.View>
        <Animated.View entering={enter(1)}>
          <Text style={styles.welcome}>
            Bienvenido de vuelta
          </Text>

          <Text style={styles.userName}>
            {user?.username}
          </Text>
        </Animated.View>

        {/* NIVEL */}
        <Animated.View entering={enter(2)}>
          <LevelCard
            level={summary.level}
            filled={summary.filled}
          />
        </Animated.View>

        {/* CONTINUAR LECCIÓN */}
        <Animated.View entering={enter(3)}>
          <ContinueCard
            symbol={nextLesson.symbol}
            number={nextLesson.number}
            topic={nextLesson.topic}
            title={nextLesson.title}
            minutes={nextLesson.minutes}
            buttonLabel={hasStarted ? 'Practicar de nuevo' : 'Empezar lección'}
            onContinue={handleContinue}
          />
        </Animated.View>

        {/* ESTADÍSTICAS */}
        <Animated.View
          entering={enter(4)}
          style={styles.statsRow}
        >
          {stats.map((stat) => (
            <StatBox
              key={stat.id}
              icon={stat.icon}
              value={stat.value}
              unit={stat.unit}
              label={stat.label}
            />
          ))}
        </Animated.View>

        {/* ACTIVIDAD SEMANAL */}
        <Animated.View entering={enter(5)}>
          <WeekCard activity={summary.week} />
        </Animated.View>

        {/* CURSOS EN PROGRESO */}
        <View style={styles.section}>

          <Animated.View entering={enter(6)}>
            <Text style={styles.sectionTitle}>
              En curso
            </Text>
          </Animated.View>

          {summary.courses.length > 0 ? (
            summary.courses.map((course, index) => (
              <Animated.View
                key={course.id}
                entering={enter(index + 7)}
              >
                <ProgressRow
                  name={course.name}
                  progress={course.progress}
                  onPress={() =>
                    router.push({
                      pathname: '/Progress',
                      params: { course: course.id },
                    })
                  }
                  icon={
                    <Ionicons
                      name="color-palette"
                      size={32}
                      color={theme.colors.textMutedSoft}
                    />
                  }
                />
              </Animated.View>
            ))
          ) : (
            <Animated.View
              entering={enter(7)}
              style={styles.empty}
            >
              <Text style={styles.emptyTitle}>
                Todavía no empiezas ningún curso
              </Text>
              <Text style={styles.emptyText}>
                Completa tu primera lección y tu avance aparecerá aquí.
              </Text>
            </Animated.View>
          )}

        </View>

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

  welcome: {
    fontSize: theme.text.title,
    fontWeight: 'bold',
    color: theme.colors.text,
  },

  userName: {
    fontSize: theme.text.body,
    color: theme.colors.text,
  },

  statsRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },

  section: {
    gap: theme.spacing.sm,
  },

  sectionTitle: {
    fontSize: theme.text.body,
    color: theme.colors.textSecondary,
  },

  empty: {
    gap: theme.spacing.xs,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.card,
  },

  emptyTitle: {
    fontSize: theme.text.subtitle,
    fontWeight: 'bold',
    color: theme.colors.text,
  },

  emptyText: {
    fontSize: theme.text.small,
    color: theme.colors.textSecondary,
  },
});
