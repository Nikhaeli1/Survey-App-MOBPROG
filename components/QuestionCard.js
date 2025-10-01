import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import OptionButton from './OptionButton';

export default function QuestionCard({ question, selectedAnswer, onAnswer }) {
  return (
    <View style={styles.card}>
      <Text style={styles.questionText}>{question.question}</Text>
      
      <View style={styles.optionsContainer}>
        {question.options.map((option, index) => (
          <OptionButton
            key={index}
            option={option}
            isSelected={selectedAnswer === option}
            onPress={() => onAnswer(option)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  questionText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 24,
  },
  optionsContainer: {
    gap: 12,
  },
});