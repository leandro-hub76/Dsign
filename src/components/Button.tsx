import { theme } from '@/constants/theme';
import { Pressable, StyleSheet, Text } from 'react-native';
type Props = { label: string; onPress: () => void };
export default function Button({ label, onPress }: Props) {
return (
<Pressable onPress={onPress} style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
<Text style={styles.label}>{label}</Text>
</Pressable>

);
}
const styles = StyleSheet.create({
button: {
backgroundColor: theme.colors.button, 
paddingVertical: 10, 
paddingHorizontal: 10, 
borderRadius: 16, 
alignItems: 'center',
},
pressed: { opacity: 0.8, transform: [{ scale: 0.98 }] },
label: {
fontSize: 16, 
fontWeight: 'normal', 
color: theme.colors.textMuted, 
},
});