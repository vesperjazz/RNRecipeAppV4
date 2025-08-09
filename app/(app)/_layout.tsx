import { Stack } from 'expo-router';

export default function AppLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ 
          title: 'My Recipe Box',
          headerShown: false,
        }} 
      />
      <Stack.Screen 
        name="settings" 
        options={{ 
          title: 'Settings',
          presentation: 'modal',
        }} 
      />
      <Stack.Screen 
        name="recipe-detail" 
        options={{ 
          title: 'Recipe Detail',
          presentation: 'card',
          headerShown: false,
        }} 
      />
      <Stack.Screen 
        name="add-recipe" 
        options={{ 
          title: 'Add Recipe',
          presentation: 'modal',
        }} 
      />
    </Stack>
  );
} 