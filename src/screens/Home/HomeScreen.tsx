import React from 'react';
import { Text, View } from 'react-native';
import { styles } from './HomeScreen.styles';

export const HomeScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recipe App</Text>
      <Text style={styles.subtitle}>Welcome to your recipe collection!</Text>
    </View>
  );
};

export default HomeScreen; 