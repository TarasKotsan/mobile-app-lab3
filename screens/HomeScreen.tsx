import React, { useCallback } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { HomeScreenProps } from '../navigation/types';

export default function HomeScreen({ navigation, route }: HomeScreenProps) {
  const { username } = route.params;

  useFocusEffect(
    useCallback(() => {
      console.log(`[Focus] Екран HomeScreen відкрито для користувача: ${username}`);
      return () => {
        console.log('[Focus] Вихід з екрану HomeScreen');
      };
    }, [username])
  );

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Вітаємо, {username}!</Text>
        <Text style={styles.subtitle}>
          Ви успішно перейшли на головний екран із передачею типізованих параметрів.
        </Text>
        <View style={styles.buttonContainer}>
          <Button
            title="Назад"
            color="#4F8EF7"
            onPress={() => navigation.goBack()}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    padding: 24,
    elevation: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4ADE80',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#CCCCCC',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  buttonContainer: {
    borderRadius: 8,
    overflow: 'hidden',
  },
});