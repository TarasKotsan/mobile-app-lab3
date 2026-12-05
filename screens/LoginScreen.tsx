import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { LoginScreenProps } from '../navigation/types';
import { useUserStore } from '../store/useUserStore';

export default function LoginScreen({ navigation }: LoginScreenProps) {
  const {
    users,
    darkTheme,
    rememberMe,
    addUser,
    loadToken,
    toggleTheme,
    setRememberMe,
  } = useUserStore();

  const [username, setUsername] = useState<string>('');

  useEffect(() => {
    loadToken();
  }, []);

  useEffect(() => {
    if (rememberMe && users.length > 0 && !username) {
      setUsername(users[0]);
    }
  }, [rememberMe, users]);

  const handleLogin = async () => {
    if (username.trim().length > 0) {
      await addUser(username.trim());
      navigation.navigate('Home', { username: username.trim() });
    }
  };

  const bg = darkTheme ? '#121212' : '#F1F5F9';
  const cardBg = darkTheme ? '#1E1E1E' : '#FFFFFF';
  const textColor = darkTheme ? '#FFFFFF' : '#0F172A';
  const subColor = darkTheme ? '#94A3B8' : '#475569';
  const inputBg = darkTheme ? '#2C2C2C' : '#F8FAFC';

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.card, { backgroundColor: cardBg }]}>
        <Text style={[styles.title, { color: textColor }]}>Авторизація</Text>

        <TextInput
          style={[styles.input, { backgroundColor: inputBg, color: textColor }]}
          placeholder="Введіть ваше ім'я"
          placeholderTextColor="#888888"
          value={username}
          onChangeText={setUsername}
        />

        <View style={styles.settingRow}>
          <Text style={{ color: textColor, fontSize: 15 }}>Темна тема (AsyncStorage)</Text>
          <Switch value={darkTheme} onValueChange={toggleTheme} />
        </View>

        <View style={styles.settingRow}>
          <Text style={{ color: textColor, fontSize: 15 }}>Запам'ятати мене</Text>
          <Switch value={rememberMe} onValueChange={setRememberMe} />
        </View>

        <View style={styles.buttonContainer}>
          <Button title="Увійти" color="#4F8EF7" onPress={handleLogin} />
        </View>

        {users.length > 0 && (
          <View style={styles.historyBox}>
            <Text style={[styles.historyTitle, { color: subColor }]}>
              Збережена історія входів (Zustand + AsyncStorage):
            </Text>
            {users.map((item, idx) => (
              <TouchableOpacity
                key={idx}
                style={[styles.historyItem, { backgroundColor: inputBg }]}
                onPress={() => setUsername(item)}
              >
                <Text style={{ color: textColor, fontSize: 15 }}>• {item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    borderRadius: 12,
    padding: 22,
    elevation: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 18,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#3D3D3D',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 16,
    marginBottom: 14,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonContainer: {
    borderRadius: 8,
    overflow: 'hidden',
    marginTop: 6,
  },
  historyBox: {
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#334155',
    paddingTop: 12,
  },
  historyTitle: {
    fontSize: 13,
    marginBottom: 8,
  },
  historyItem: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginBottom: 6,
  },
});