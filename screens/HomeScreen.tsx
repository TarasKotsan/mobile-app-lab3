import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { HomeScreenProps } from '../navigation/types';
import { useUserStore } from '../store/useUserStore';
import {
  initDatabase,
  createNote,
  getAllNotes,
  updateNote,
  deleteNote,
  NoteItem,
} from '../services/database';

export default function HomeScreen({ navigation, route }: HomeScreenProps) {
  const { username } = route.params;
  const { token, darkTheme, logoutUser } = useUserStore();

  const [notes, setNotes] = useState<NoteItem[]>([]);
  const [noteText, setNoteText] = useState<string>('');
  const [editingId, setEditingId] = useState<number | null>(null);

  const loadNotes = async () => {
    const data = await getAllNotes();
    setNotes(data);
  };

  useEffect(() => {
    const setup = async () => {
      await initDatabase();
      await loadNotes();
    };
    setup();
  }, []);

  // CREATE або UPDATE
  const handleSaveNote = async () => {
    if (!noteText.trim()) return;
    if (editingId !== null) {
      const target = notes.find((n) => n.id === editingId);
      await updateNote(editingId, noteText.trim(), target ? target.done : 0);
      setEditingId(null);
    } else {
      await createNote(noteText.trim());
    }
    setNoteText('');
    await loadNotes();
  };

  // UPDATE (перемикання статусу виконання)
  const handleToggleDone = async (item: NoteItem) => {
    await updateNote(item.id, item.title, item.done ? 0 : 1);
    await loadNotes();
  };

  // DELETE
  const handleDeleteNote = async (id: number) => {
    await deleteNote(id);
    if (editingId === id) {
      setEditingId(null);
      setNoteText('');
    }
    await loadNotes();
  };

  const handleLogout = async () => {
    await logoutUser();
    navigation.goBack();
  };

  const bg = darkTheme ? '#121212' : '#F1F5F9';
  const cardBg = darkTheme ? '#1E1E1E' : '#FFFFFF';
  const textColor = darkTheme ? '#FFFFFF' : '#0F172A';
  const inputBg = darkTheme ? '#2C2C2C' : '#F8FAFC';

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.card, { backgroundColor: cardBg }]}>
        <Text style={styles.title}>Вітаємо, {username}!</Text>
        <Text style={styles.tokenText}>
          SecureStore Token: {token ? `${token.slice(0, 22)}...` : 'відсутній'}
        </Text>

        <Text style={[styles.sectionTitle, { color: textColor }]}>
          Локальна БД SQLite (CRUD-операції):
        </Text>

        <View style={styles.row}>
          <TextInput
            style={[styles.input, { backgroundColor: inputBg, color: textColor }]}
            placeholder="Введіть запис для SQLite..."
            placeholderTextColor="#888888"
            value={noteText}
            onChangeText={setNoteText}
          />
          <Button
            title={editingId !== null ? 'Зберегти' : 'Додати'}
            color="#4F8EF7"
            onPress={handleSaveNote}
          />
        </View>

        <FlatList
          data={notes}
          keyExtractor={(item) => item.id.toString()}
          style={{ maxHeight: 220, marginVertical: 10 }}
          renderItem={({ item }) => (
            <View style={[styles.noteRow, { backgroundColor: inputBg }]}>
              <TouchableOpacity
                style={{ flex: 1 }}
                onPress={() => handleToggleDone(item)}
              >
                <Text
                  style={{
                    color: item.done ? '#4ADE80' : textColor,
                    textDecorationLine: item.done ? 'line-through' : 'none',
                    fontSize: 15,
                  }}
                >
                  {item.done ? '✓ ' : '• '}
                  {item.title}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => {
                  setEditingId(item.id);
                  setNoteText(item.title);
                }}
              >
                <Text style={{ color: '#60A5FA', fontWeight: 'bold' }}>Ред.</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => handleDeleteNote(item.id)}
              >
                <Text style={{ color: '#F87171', fontWeight: 'bold' }}>Вид.</Text>
              </TouchableOpacity>
            </View>
          )}
        />

        <View style={{ marginTop: 8 }}>
          <Button title="Вийти (очистити токен)" color="#EF4444" onPress={handleLogout} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 18,
  },
  card: {
    width: '100%',
    borderRadius: 12,
    padding: 20,
    elevation: 6,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#4ADE80',
    textAlign: 'center',
  },
  tokenText: {
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#3D3D3D',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 15,
  },
  noteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 8,
    marginBottom: 6,
  },
  actionBtn: {
    marginLeft: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
});