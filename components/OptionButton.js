import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function OptionButton({ option, isSelected, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.button,
        isSelected && styles.buttonSelected
      ]}
    >
      <Text style={[
        styles.text,
        isSelected && styles.textSelected
      ]}>
        {option}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    backgroundColor: 'white',
  },
  buttonSelected: {
    backgroundColor: '#F3E8FF',
    borderColor: '#7C3AED',
  },
  text: {
    fontSize: 16,
    color: '#374151',
  },
  textSelected: {
    color: '#5B21B6',
    fontWeight: '600',
  },
});