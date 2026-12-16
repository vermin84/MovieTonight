import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#1B1D22',
          borderTopColor: '#262930',
        },
        tabBarActiveTintColor: '#F0A43A',
        tabBarInactiveTintColor: '#A1A4AC',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Главная',
        }}
      />

      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Избранное',
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'Профиль',
        }}
      />
    </Tabs>
  );
}