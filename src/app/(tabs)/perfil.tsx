import { router } from 'expo-router';
import Head from 'expo-router/head';
import { ScrollView, StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../components/Button';
import Header from '../../components/Header';
import LessonStats from '../../components/LessonStats';
import PremiumCard from '../../components/PremiumCard';
import ProfileInfo from '../../components/ProfileInfo';
import RankProgress from '../../components/RankProgress';
import { Theme } from '../../constants/theme';
import { useStyles } from '../../context/ThemeContext';
const enter = (index: number) => FadeInDown.delay(index * 100);

export default function Perfil() {
  const styles = useStyles(createStyles);
  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Head>
  <title>Mi Perfil - Progreso de Aprendizaje</title>
  <meta
    name="description"
    content="Consulta tu perfil, nivel, experiencia y progreso en tus cursos de diseño UI/UX."
  />
</Head>
      <ScrollView contentContainerStyle={styles.content}>
        <Animated.View entering={enter(0)}>
          <Header />
        </Animated.View>
        <Animated.View entering={enter(1)}>
          <ProfileInfo />
        </Animated.View>
        <Animated.View entering={enter(2)}>
          <RankProgress />
        </Animated.View>
        <Animated.View entering={enter(3)}>
          <Button
            label="Ver mi progreso"
            onPress={() => router.push('/Progress')}
          />
        </Animated.View>
        <Animated.View entering={enter(4)}>
          <PremiumCard />
        </Animated.View>
        <Animated.View entering={enter(5)}>
          <LessonStats />
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.xl, gap: theme.spacing.lg },
});