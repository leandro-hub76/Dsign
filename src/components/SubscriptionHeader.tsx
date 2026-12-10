import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';

export default function SubscriptionHeader() {
  const theme = useTheme();
  const styles = useStyles(createStyles);
    return (
        <View style={styles.header}>
            <Pressable
                style={styles.backButton}
                onPress={() => router.back()}
                accessibilityRole="button"
                accessibilityLabel="Volver"
            >
                <Ionicons name="chevron-back" size={theme.text.title} color={theme.colors.text} accessible={false} />
            </Pressable>
            <Image source={require('../../assets/images/logo.png')} style={styles.logo} />
            <View style={styles.texts}>
                <Text style={styles.title}>Aprende sin límites</Text>
                <Text style={styles.subtitle}>Accede a todos los beneficios</Text>
            </View>
        </View>
    );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    header: { gap: theme.spacing.md },
    backButton: {
        alignSelf: 'flex-start',
        minWidth: 48,
        minHeight: 48,
        justifyContent: 'center',
        alignItems: 'center',
        padding: theme.spacing.sm,
        borderRadius: theme.radius.sm,
        backgroundColor: theme.colors.card,
    },
    logo: {
        width: 105,
        height: 105,
        borderRadius: theme.radius.full,
        alignSelf: 'center',
    },
    texts: { alignItems: 'center', gap: theme.spacing.xs },
    title: { fontSize: theme.text.title, fontWeight: 'bold', color: theme.colors.text },
    subtitle: { fontSize: theme.text.caption, color: theme.colors.primary },
});