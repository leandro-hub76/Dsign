import Feather from '@expo/vector-icons/Feather';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { theme } from '../../constants/theme';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: theme.colors.textMuted,
        tabBarInactiveTintColor: theme.colors.primary,

        tabBarStyle: styles.tabBar,
        tabBarItemStyle: styles.tabBarItem,

        tabBarBackground: () => (
          <View style={styles.tabBarBackground} />
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarAccessibilityLabel: 'Inicio',
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconContainer, focused && styles.selectedIcon]}>
              <Ionicons name="home-outline" size={23} color={color} />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          tabBarAccessibilityLabel: 'Explorar',
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconContainer, focused && styles.selectedIcon]}>
              <Ionicons name="compass-outline" size={23} color={color} />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="perfil"
        options={{
          tabBarAccessibilityLabel: 'Perfil',
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconContainer, focused && styles.selectedIcon]}>
              <Feather name="user" size={23} color={color} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    height: 68,
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 22,
    borderTopWidth: 0,
    backgroundColor: theme.colors.background,
    elevation: 6,
    shadowColor: theme.colors.text,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    paddingTop: 6,
    paddingBottom: 6,
  },

  tabBarBackground: {
    flex: 1,
    backgroundColor: theme.colors.background,
    borderRadius: 22,
  },

  tabBarItem: {
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
    marginVertical: 4,
    minHeight: 48,
    borderRadius: 15,
  },

  iconContainer: {
    width: 48,
    height: 42,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 14,
  },

  selectedIcon: {
    backgroundColor: theme.colors.primary,
    borderRadius: 14,
  },
});