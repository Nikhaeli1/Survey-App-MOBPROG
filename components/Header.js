import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header({ currentQuestion, totalQuestions }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Customer Survey</Text>
      <Text style={styles.subtitle}>
        Question {currentQuestion} of {totalQuestions}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
});