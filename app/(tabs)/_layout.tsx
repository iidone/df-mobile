import { Feather } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '../../src/theme/colors';

const icons = {
  index: 'home',
  designer: 'tool',
  favorites: 'heart',
  cart: 'shopping-bag',
  profile: 'user',
} as const;

export default function TabLayout() {
  const { bottom } = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.accentLight,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
          height: 68 + bottom,
          paddingTop: 7,
          paddingBottom: Math.max(bottom + 8, 14),
        },
        tabBarLabelStyle: { fontSize: 10, marginTop: 2 },
        tabBarIcon: ({ color, size }) => (
          <Feather
            name={icons[route.name as keyof typeof icons] ?? 'circle'}
            color={typeof color === 'string' ? color : colors.muted}
            size={size}
          />
        ),
      })}
    >
      <Tabs.Screen name="index" options={{ title: 'Главная' }} />
      <Tabs.Screen name="designer" options={{ title: 'Конструктор' }} />
      <Tabs.Screen name="favorites" options={{ title: 'Избранное' }} />
      <Tabs.Screen name="cart" options={{ title: 'Корзина' }} />
      <Tabs.Screen name="profile" options={{ title: 'Ещё' }} />
      <Tabs.Screen name="catalog" options={{ href: null }} />
    </Tabs>
  );
}
