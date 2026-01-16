import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PanGestureHandler } from 'react-native-gesture-handler';
import { FontAwesome } from '@expo/vector-icons';

export default function App() {
  const [count, setCount] = useState(0);

  let lastX = 0;

  const onGestureEvent = (event) => {
    const { translationX } = event.nativeEvent;

    // If dragged right more than 50px
    if (translationX - lastX > 50) {
      setCount(prev => prev + 1);
      lastX = translationX;
    }

    // If dragged left more than 50px
    if (translationX - lastX < -50) {
      setCount(prev => (prev > 0 ? prev - 1 : 0));
      lastX = translationX;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.countText}>Count: {count}</Text>
      <PanGestureHandler onGestureEvent={onGestureEvent}>
        <View style={styles.button}>
          <FontAwesome name="plus" size={40} color="white" />
        </View>
      </PanGestureHandler>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  countText: {
    fontSize: 30,
    marginBottom: 50,
  },
  button: {
    width: 80,
    height: 80,
    backgroundColor: '#007AFF',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
