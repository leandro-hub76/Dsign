
import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { Theme } from '../constants/theme';
import { useStyles, useTheme } from '../context/ThemeContext';

export type OptionState = 'idle' | 'selected' | 'correct' | 'wrong';

type Props = {
  letter: string;
  label?: string;
  swatches?: string[];
  variant?: 'row' | 'tile';
  state: OptionState;
  disabled: boolean;
  onPress: () => void;
};

export default function OptionCard({
  letter, label, swatches, variant = 'row', state, disabled, onPress,
}: Props) {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const isTile = variant === 'tile';
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const badge = (
    <View style={[styles.badge, isTile && styles.badgeSmall]}>
      <Text
        maxFontSizeMultiplier={1.3}
        style={[styles.letter, isTile && styles.letterSmall]}
      >{letter}</Text>
    </View>
  );

  const colorsRow = swatches && (
    <View style={styles.swatches}>
      {swatches.map((color, index) => (
        <View
          key={index}
          style={[styles.swatch, isTile && styles.swatchTile, { backgroundColor: color }]}
        />
      ))}
    </View>
  );

  const description = [label, swatches ? `paleta de ${swatches.length} colores` : null]
    .filter(Boolean)
    .join(', ');
  const feedback =
    state === 'correct' ? ', respuesta correcta' : state === 'wrong' ? ', respuesta incorrecta' : '';

  const icon =
    state === 'correct' ? (
      <Ionicons name="checkmark" size={20} color={theme.colors.success} />
    ) : state === 'wrong' ? (
      <Ionicons name="close" size={20} color={theme.colors.error} />
    ) : null;

  return (
    <Animated.View style={[isTile ? styles.tileWrapper : styles.rowWrapper, animatedStyle]}>
      <Pressable
        style={[styles.base, isTile ? styles.tile : styles.row, styles[state]]}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={`Opción ${letter}: ${description}${feedback}`}
        accessibilityState={{ selected: state === 'selected', disabled }}
      >
        {isTile ? (
          <>
            {colorsRow}
            <View style={styles.footer}>
              {badge}
              {icon}
            </View>
          </>
        ) : (
          <>
            {badge}
            {colorsRow}
            <Text style={styles.label}>{label}</Text>
            {icon}
          </>
        )}
      </Pressable>
    </Animated.View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
  rowWrapper: { width: '100%' },
  tileWrapper: { width: '48%' },
  base: {
    borderRadius: theme.radius.md,
    borderWidth: 2,
    borderColor: 'transparent',
    backgroundColor: theme.colors.card,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    padding: theme.spacing.xs,
  },
  tile: {
    width: '100%',
    alignItems: 'center',
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.md,
  },
  idle: {},
  selected: { borderColor: theme.colors.primarySoft },
  correct: { borderColor: theme.colors.success, backgroundColor: theme.colors.successSoft },
  wrong: { borderColor: theme.colors.error, backgroundColor: theme.colors.errorSoft },
  badge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeSmall: { width: 26, height: 26, borderRadius: 8 },
  letter: { fontSize: theme.text.body, fontWeight: 'bold', color: theme.colors.onPrimary },
  letterSmall: { fontSize: theme.text.small },
  swatches: { flexDirection: 'row', gap: 6 },
  swatch: { width: 24, height: 24, borderRadius: 8 },
  swatchTile: { width: 30, height: 30 },
  label: { flex: 1, fontSize: theme.text.body, fontWeight: '600', color: theme.colors.text },
  footer: { flexDirection: 'row', alignItems: 'center', gap: 6 },
});
