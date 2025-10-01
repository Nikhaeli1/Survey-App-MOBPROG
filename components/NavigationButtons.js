import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function NavigationButtons({ 
  currentQuestion, 
  totalQuestions, 
  isAnswered, 
  onPrevious, 
  onNext 
}) {
  const isFirstQuestion = currentQuestion === 0;
  const isLastQuestion = currentQuestion === totalQuestions - 1;

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={onPrevious}
        disabled={isFirstQuestion}
        style={[
          styles.button,
          styles.previousButton,
          isFirstQuestion && styles.buttonDisabled
        ]}
      >
        <Text style={[
          styles.buttonText,
          isFirstQuestion && styles.buttonTextDisabled
        ]}>
          Previous
        </Text>
      </TouchableOpacity>

      {isAnswered && (
        <TouchableOpacity
          onPress={onNext}
          style={[styles.button, styles.nextButton]}
        >
          <Text style={styles.nextButtonText}>
            {isLastQuestion ? 'Finish' : 'Next'}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 'auto',
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  previousButton: {
    backgroundColor: '#D1D5DB',
  },
  buttonDisabled: {
    backgroundColor: '#E5E7EB',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  buttonTextDisabled: {
    color: '#9CA3AF',
  },
  nextButton: {
    backgroundColor: '#7C3AED',
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
});