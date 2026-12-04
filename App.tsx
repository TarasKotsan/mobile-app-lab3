import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  StatusBar,
} from 'react-native';

export default function App() {
  const [username, setUsername] = useState<string>('');
  const [showGreeting, setShowGreeting] = useState<boolean>(false);

  const handleLogin = () => {
    if (username.trim().length > 0) {
      setShowGreeting(true);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.card}>
        <Text style={styles.title}>Авторизація</Text>

        <TextInput
          style={styles.input}
          placeholder="Введіть ваше ім'я"
          placeholderTextColor="#888888"
          value={username}
          onChangeText={(text) => {
            setUsername(text);
            if (showGreeting) setShowGreeting(false);
          }}
        />

        <View style={styles.buttonContainer}>
          <Button title="Увійти" color="#4F8EF7" onPress={handleLogin} />
        </View>

        {showGreeting && (
          <Text style={styles.greeting}>Привіт, {username}!</Text>
        )}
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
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
  greeting: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: '600',
    color: '#4ADE80',
    textAlign: 'center',
  },
});