import React from 'react';
import { View, StyleSheet } from 'react-native';
import Header from './Header';
import ProgressBar from './ProgressBar';
import QuestionCard from './QuestionCard';
import NavigationButtons from './NavigationButtons';
import { surveyQuestions } from '../data/questions';

export default function SurveyScreen({ 
  currentQuestion, 
  answers, 
  onAnswer, 
  onPrevious, 
  onNext 
}) {
  const progress = ((currentQuestion + 1) / surveyQuestions.length) * 100;
  const isAnswered = answers[currentQuestion] !== undefined;

  return (
    <View style={styles.content}>
      <Header 
        currentQuestion={currentQuestion + 1}
        totalQuestions={surveyQuestions.length}
      />
      
      <ProgressBar progress={progress} />
      
      <QuestionCard
        question={surveyQuestions[currentQuestion]}
        selectedAnswer={answers[currentQuestion]}
        onAnswer={onAnswer}
      />
      
      <NavigationButtons
        currentQuestion={currentQuestion}
        totalQuestions={surveyQuestions.length}
        isAnswered={isAnswered}
        onPrevious={onPrevious}
        onNext={onNext}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    padding: 20,
  },
});