import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ResultItem({ questionNumber, question, answer }) {
  return (
    <View style={styles.container}>
      <Text style={styles.questionNumber}>
        Question {questionNumber}
      </Text>
      <Text style={styles.question}>{question}</Text>
      <View style={styles.answerBox}>
        <Text style={styles.answer}>{answer}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  questionNumber: {
    fontSize: 12,
    fontWeight: '600',
    color: '#7C3AED',
    marginBottom: 8,
  },
  question: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 8,
  },
  answerBox: {
    backgroundColor: '#F3E8FF',
    borderRadius: 8,
    padding: 12,
  },
  answer: {
    color: '#5B21B6',
    fontWeight: '600',
  },
});