import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import Head from 'expo-router/head';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import { Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';
import { markOnboardingSeen } from '../storage/data';

type Slide = {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  text: string;
};

const slides: Slide[] = [
  {
    id: 'lessons',
    icon: 'book',
    title: 'Aprende diseño con lecciones cortas',
    text: 'Color, tipografía, UI/UX, layout, marca y fotografía. Cada lección termina con un quiz y te da XP para subir de nivel.',
  },
  {
    id: 'streak',
    icon: 'flame',
    title: 'Mantén tu racha',
    text: 'Practica una lección cada día. Mientras no faltes, tu racha sigue creciendo.',
  },
  {
    id: 'hearts',
    icon: 'heart',
    title: 'Cuida tus corazones',
    text: 'Empiezas cada lección con 5 corazones y pierdes uno con cada respuesta incorrecta. Si te quedas sin ellos, la lección termina.',
  },
];

export default function Onboarding() {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const [step, setStep] = useState(0);

  const slide = slides[step];
  const isLast = step === slides.length - 1;

  async function finish() {
    await markOnboardingSeen();
    router.replace('/Login');
  }

  function handleNext() {
    if (isLast) {
      finish();
    } else {
      setStep(step + 1);
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <Head>
        <title>Bienvenido a Dsign - Aprende diseño</title>
        <meta
          name="description"
          content="Conoce cómo funcionan las lecciones, la racha y los corazones de Dsign."
        />
      </Head>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.top}>
          <Pressable
            style={styles.skip}
            onPress={finish}
            accessibilityRole="button"
            accessibilityLabel="Saltar introducción"
          >
            <Text style={styles.skipText}>Saltar</Text>
          </Pressable>
        </View>

        <Animated.View
          key={slide.id}
          entering={FadeInDown.duration(350)}
          style={styles.slide}
        >
          <View style={styles.illustration}>
            <Ionicons
              name={slide.icon}
              size={64}
              color={theme.colors.textMutedSoft}
              accessible={false}
            />
          </View>

          <Text style={styles.title} accessibilityRole="header">
            {slide.title}
          </Text>
          <Text style={styles.text}>{slide.text}</Text>
        </Animated.View>

        <View
          style={styles.dots}
          accessible
          accessibilityLabel={`Paso ${step + 1} de ${slides.length}`}
        >
          {slides.map((item, index) => (
            <View
              key={item.id}
              style={[styles.dot, index === step && styles.dotActive]}
            />
          ))}
        </View>

        <Button label={isLast ? 'Empezar' : 'Siguiente'} onPress={handleNext} />
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  content: {
    flexGrow: 1,
    padding: theme.spacing.xl,
    gap: theme.spacing.xl,
  },
  top: { alignItems: 'flex-end' },
  skip: {
    minWidth: 48,
    minHeight: 48,
    paddingHorizontal: theme.spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  skipText: {
    fontSize: theme.text.body,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  slide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: theme.spacing.lg,
  },
  illustration: {
    width: 140,
    height: 140,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.courseCard,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
    fontSize: theme.text.title,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  text: {
    textAlign: 'center',
    fontSize: theme.text.body,
    color: theme.colors.textSecondary,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: theme.spacing.xs,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.track,
  },
  dotActive: {
    width: 28,
    backgroundColor: theme.colors.primary,
  },
});
