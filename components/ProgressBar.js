import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function ProgressBar({ progress }) {
  return (
    <View style={styles.container}>
      <View style={[styles.bar, { width: `${progress}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 10,
    marginBottom: 30,
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    backgroundColor: '#7C3AED',
    borderRadius: 10,
  },
});