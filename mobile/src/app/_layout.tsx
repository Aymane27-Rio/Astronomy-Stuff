import { DarkTheme, ThemeProvider, Tabs } from 'expo-router';
import { Text } from 'react-native';
import { SavedTopicsProvider } from '@/hooks/use-saved-topics';

export default function TabLayout() {
  return (
    <ThemeProvider value={DarkTheme}>
      <SavedTopicsProvider>
        <Tabs
          screenOptions={{
            headerShown: false,
            sceneStyle: { backgroundColor: '#070b14' },
            tabBarActiveTintColor: '#9fd7ff',
            tabBarInactiveTintColor: '#7d8aa1',
            tabBarStyle: {
              backgroundColor: '#0b1120',
              borderTopColor: 'rgba(173, 204, 237, 0.13)',
              height: 83,
              paddingTop: 9,
              paddingBottom: 23,
            },
            tabBarLabelStyle: { fontSize: 10, fontWeight: '700' },
          }}>
          <Tabs.Screen name="index" options={{ title: 'Discover', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>⌂</Text> }} />
          <Tabs.Screen name="explore" options={{ title: 'Explore', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>⌕</Text> }} />
          <Tabs.Screen name="sky" options={{ title: 'Sky', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 17 }}>✧</Text> }} />
          <Tabs.Screen name="saved" options={{ title: 'Saved', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 18 }}>♡</Text> }} />
          <Tabs.Screen name="chapter/[slug]" options={{ href: null }} />
        </Tabs>
      </SavedTopicsProvider>
    </ThemeProvider>
  );
}
