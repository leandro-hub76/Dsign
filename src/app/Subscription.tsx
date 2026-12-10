import SubscriptionHeader from '@/components/SubscriptionHeader';
import SubscriptionPlans from '@/components/SubscriptionPlans';
import { router } from 'expo-router';
import Head from 'expo-router/head';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import SubscriptionBenefits from '../components/SubscriptionBenefits';
import { Theme } from '../constants/theme';
import { useStyles } from '../context/ThemeContext';
export default function Subscription() {
  const styles = useStyles(createStyles);
  return (
    <SafeAreaView style={styles.screen}>
      <Head>
  <title>Suscripción Premium - Mejora tu Aprendizaje</title>
  <meta
    name="description"
    content="Descubre los beneficios de Premium, desbloquea nuevas lecciones y disfruta de una experiencia de aprendizaje más completa."
  />
</Head>
      <ScrollView contentContainerStyle={styles.content}>
        
        <SubscriptionHeader />
        <SubscriptionBenefits />
        <SubscriptionPlans />
        <Button label="Probar 7 días gratis" onPress={() => router.replace('/')} />
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.xl, gap: theme.spacing.lg },
});