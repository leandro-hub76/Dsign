
import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import Head from 'expo-router/head';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';

type Content = {
  title: string;
  description: string;
  status: 'ready' | 'soon';
  bullets?: string[];
};

const sections: Record<string, Content> = {
  password: {
    title: 'Cambiar contraseña',
    description: 'Esta función estará disponible en una próxima actualización.',
    status: 'soon',
  },
  email: {
    title: 'Correo electrónico',
    description: 'La actualización del correo estará disponible próximamente.',
    status: 'soon',
  },
  language: {
    title: 'Idioma',
    description: 'Por ahora, Dsign está disponible en español.',
    status: 'soon',
    bullets: ['Español · Actual'],
  },
  help: {
    title: 'Centro de ayuda',
    description: 'Aquí tienes algunas indicaciones para utilizar Dsign.',
    status: 'ready',
    bullets: [
      'Cursos: entra en Explorar para buscar temas y comenzar una lección.',
      'Progreso: revisa tu nivel, racha y estadísticas desde Perfil.',
      'Lecciones: responde las preguntas y pulsa Comprobar para continuar.',
    ],
  },
  report: {
    title: 'Reportar un problema',
    description: 'El formulario de reportes estará disponible próximamente.',
    status: 'soon',
  },
  terms: {
    title: 'Términos y condiciones',
    description: 'Los términos y condiciones se añadirán próximamente.',
    status: 'soon',
  },
  privacy: {
    title: 'Política de privacidad',
    description: 'La política de privacidad se incorporará a esta sección.',
    status: 'soon',
  },
  about: {
    title: 'Sobre Dsign',
    description:
      'Dsign es una aplicación para aprender las bases del diseño mediante lecciones cortas y prácticas.',
    status: 'ready',
    bullets: [
      'Color, tipografía, UI/UX, layout, marca y fotografía.',
      'Lecciones con quizzes de opción múltiple.',
      'XP, niveles, rachas y rangos para acompañar tu aprendizaje.',
    ],
  },
};

export default function SettingsDetail() {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const { section } = useLocalSearchParams<{ section?: string }>();
  const content = sections[section ?? ''] ?? sections.about;
  const isSoon = content.status === 'soon';

  return (
    <SafeAreaView style={styles.screen}>
      <Head>
        <title>{content.title} - Dsign</title>
      </Head>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Pressable style={styles.back} onPress={() => router.back()}
  accessibilityRole="button" accessibilityLabel="Volver" hitSlop={8}><Ionicons name="chevron-back" size={18} color={theme.colors.text} accessible={false} />
</Pressable>
          <Text style={styles.title}>{content.title}</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.icon}>
            <Ionicons
              name={isSoon ? 'time-outline' : 'information-circle-outline'}
              size={30}
              color={theme.colors.primary}
            />
          </View>

          <Text style={styles.description}>{content.description}</Text>

          {content.bullets?.map((item) => (
            <View key={item} style={styles.bullet}>
              <Ionicons
                name="checkmark-circle"
                size={18}
                color={theme.colors.primarySoft}
              />
              <Text style={styles.bulletText}>{item}</Text>
            </View>
          ))}

          {isSoon && (
            <View style={styles.notice}>
              <Text style={styles.noticeText}>Próximamente</Text>
            </View>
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
    flexGrow: 1,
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
    flex: 1,
    fontSize: theme.text.title,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  card: {
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.card,
    gap: theme.spacing.md,
  },
  icon: {
    width: 56,
    height: 56,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.track,
    alignItems: 'center',
    justifyContent: 'center',
  },
  description: {
    fontSize: theme.text.body,
    lineHeight: 22,
    color: theme.colors.text,
  },
  bullet: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.sm,
  },
  bulletText: {
    flex: 1,
    fontSize: theme.text.body,
    lineHeight: 21,
    color: theme.colors.textSecondary,
  },
  notice: {
    alignSelf: 'flex-start',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.track,
  },
  noticeText: {
    fontSize: theme.text.caption,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
});
