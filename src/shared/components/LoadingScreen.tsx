import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { baseColors, typography } from '../theme';

interface Props {
  message?: string;
  color?: string;
}

export function LoadingScreen({ message = 'Cargando...', color = baseColors.gray500 }: Props) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={color} />
      <Text style={[styles.text, { color }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    backgroundColor: baseColors.gray50,
  },
  text: {
    fontSize: typography.fontSizes.md,
    fontWeight: typography.fontWeights.medium,
  },
});
