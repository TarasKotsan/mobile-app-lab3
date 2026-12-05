import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  AppState,
  AppStateStatus,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { LoginScreenProps } from '../navigation/types';

const INPUT_STORAGE_KEY = '@saved_username_input';

export default function LoginScreen({ navigation }: LoginScreenProps) {
  const [enteredName, setEnteredName] = useState<string>('');

  // 1. Відновлення збереженого тексту поля вводу після перезапуску додатку
  useEffect(() => {
    const loadSavedInput = async () => {
      try {
        const saved = await AsyncStorage.getItem(INPUT_STORAGE_KEY);
        if (saved !== null) {
          setEnteredName(saved);
          console.log('[Persistence] Відновлено ім’я з пам’яті:', saved);
        }
      } catch (e) {
        console.error('Помилка читання стану:', e);
      }
    };
    loadSavedInput();
  }, []);

  // 2. Підписка на AppState (active / background / inactive)
  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      (nextAppState: AppStateStatus) => {
        console.log(`[AppState] Стан додатку змінився на: ${nextAppState}`);
      }
    );
    return () => subscription.remove();
  }, []);

  // 3. Подія фокусу екрана (useFocusEffect)
  useFocusEffect(
    useCallback(() => {
      console.log('[Focus] Екран LoginScreen отримав фокус');
      return () => {
        console.log('[Focus] Екран LoginScreen втратив фокус');
      };
    }, [])
  );

  const handleChangeText = async (text: string) => {
    setEnteredName(text);
    try {
      await AsyncStorage.setItem(INPUT_STORAGE_KEY, text);
    } catch (e) {
      console.error('Помилка збереження стану:', e);
    }
  };

  const handleLogin = () => {
    if (enteredName.trim().length > 0) {
      navigation.navigate('Home', { username: enteredName.trim() });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Авторизація</Text>
        <TextInput
          style={styles.input}
          placeholder="Введіть ваше ім'я"
          placeholderTextColor="#888888"
          value={enteredName}
          onChangeText={handleChangeText}
        />
        <View style={styles.buttonContainer}>
          <Button title="Увійти" color="#4F8EF7" onPress={handleLogin} />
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
    color: '#FFFFFF',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#2C2C2C',
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#3D3D3D',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  buttonContainer: {
    borderRadius: 8,
    overflow: 'hidden',
  },
});