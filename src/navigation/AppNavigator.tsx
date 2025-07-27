import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';

export const AppNavigator: React.FC = () => {
  return (
    <>
      <StatusBar style="auto" />
      <Stack>
        <Stack.Screen name="index" options={{ title: 'Recipe App' }} />
      </Stack>
    </>
  );
};

export default AppNavigator; 