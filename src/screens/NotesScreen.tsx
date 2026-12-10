import { useEffect, useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { ShelfStackParamList } from '../navigation/RootNavigator';
import { useShelf } from '../context/ShelfContext';
import { theme } from '../theme';

type Props = NativeStackScreenProps<ShelfStackParamList, 'Notes'>;

export function NotesScreen({ route, navigation }: Props) {
  const { bookId } = route.params;
  const { books, saveNote, removeBook } = useShelf();
  const book = books.find((item) => item.id === bookId);
  const [note, setNote] = useState(book?.note ?? '');

  useEffect(() => {
    setNote(book?.note ?? '');
  }, [book?.note]);

  if (!book) {
    return (
      <View style={styles.centered}>
        <Text>Livro não encontrado.</Text>
      </View>
    );
  }

  const save = async () => {
    try {
      await saveNote(book.id, note);
      Alert.alert('Anotação salva', 'Sua nota foi armazenada permanentemente.');
    } catch {
      Alert.alert('Erro', 'Não foi possível salvar a anotação.');
    }
  };

  const remove = () => {
    Alert.alert('Remover livro', 'Deseja excluir este livro da estante?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          await removeBook(book.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.bookHeader}>
        {book.formats['image/jpeg'] ? (
          <Image source={{ uri: book.formats['image/jpeg'] }} style={styles.cover} />
        ) : (
          <View style={[styles.cover, styles.placeholder]}>
            <Ionicons name="book-outline" size={34} color="#AAA" />
          </View>
        )}
        <View style={styles.bookInfo}>
          <Text numberOfLines={3} style={styles.title}>{book.title}</Text>
          <Text numberOfLines={2} style={styles.author}>
            {book.authors[0]?.name ?? 'Autor desconhecido'}
          </Text>
        </View>
      </View>

      <Text style={styles.label}>Minha anotação</Text>
      <TextInput
        value={note}
        onChangeText={setNote}
        placeholder="Escreva seu resumo ou impressão sobre a leitura..."
        placeholderTextColor="#999"
        multiline
        textAlignVertical="top"
        style={styles.noteInput}
      />

      <Pressable style={styles.saveButton} onPress={save}>
        <Ionicons name="save-outline" size={21} color="#FFF" />
        <Text style={styles.saveText}>Salvar anotação</Text>
      </Pressable>

      <Pressable style={styles.removeButton} onPress={remove}>
        <Ionicons name="trash-outline" size={20} color="#B64C4C" />
        <Text style={styles.removeText}>Excluir da estante</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { padding: 16 },
  bookHeader: {
    height: 112,
    padding: 10,
    borderRadius: 14,
    backgroundColor: theme.colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cover: { width: 72, height: 92, borderRadius: 8 },
  placeholder: { backgroundColor: '#EEE', alignItems: 'center', justifyContent: 'center' },
  bookInfo: { flex: 1, marginLeft: 12 },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.colors.text,
    fontFamily: theme.fontFamily,
  },
  author: {
    marginTop: 7,
    color: theme.colors.muted,
    fontFamily: theme.fontFamily,
  },
  label: {
    marginTop: 20,
    marginBottom: 8,
    fontWeight: '800',
    color: theme.colors.text,
    fontFamily: theme.fontFamily,
  },
  noteInput: {
    minHeight: 190,
    borderRadius: 12,
    backgroundColor: theme.colors.surface,
    padding: 14,
    fontSize: 16,
    lineHeight: 22,
    color: theme.colors.text,
    fontFamily: theme.fontFamily,
  },
  saveButton: {
    height: 52,
    marginTop: 14,
    borderRadius: 12,
    backgroundColor: theme.colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  saveText: {
    color: theme.colors.surface,
    fontSize: 16,
    fontWeight: '700',
    fontFamily: theme.fontFamily,
  },
  removeButton: {
    height: 48,
    marginTop: 10,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  removeText: {
    color: theme.colors.danger,
    fontWeight: '700',
    fontFamily: theme.fontFamily,
  },
});
