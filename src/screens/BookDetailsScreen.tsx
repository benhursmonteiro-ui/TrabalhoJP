import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ExploreStackParamList } from '../navigation/RootNavigator';
import { useShelf } from '../context/ShelfContext';
import { theme } from '../theme';

type Props = NativeStackScreenProps<ExploreStackParamList, 'Details'>;

export function BookDetailsScreen({ route }: Props) {
  const { book } = route.params;
  const { saveBook, removeBook, isSaved } = useShelf();
  const saved = isSaved(book.id);

  const toggleSaved = async () => {
    try {
      if (saved) await removeBook(book.id);
      else await saveBook(book);
    } catch {
      Alert.alert('Erro', 'Não foi possível atualizar sua estante.');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {book.formats['image/jpeg'] ? (
        <Image source={{ uri: book.formats['image/jpeg'] }} style={styles.cover} />
      ) : (
        <View style={[styles.cover, styles.placeholder]}>
          <Ionicons name="book-outline" size={64} color={theme.colors.placeholder} />
        </View>
      )}
      <Text style={styles.title}>{book.title}</Text>
      <Text style={styles.author}>
        {book.authors.map((author) => author.name).join(', ') || 'Autor desconhecido'}
      </Text>

      <View style={styles.infoRow}>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Idiomas</Text>
          <Text style={styles.infoValue}>
            {book.languages.join(', ') || 'Não informado'}
          </Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Downloads</Text>
          <Text style={styles.infoValue}>{book.download_count.toLocaleString('pt-BR')}</Text>
        </View>
      </View>

      <Pressable
        style={[styles.saveButton, saved && styles.removeButton]}
        onPress={toggleSaved}
      >
        <Ionicons
          name={saved ? 'trash-outline' : 'bookmark'}
          size={21}
          color="#FFF"
        />
        <Text style={styles.saveText}>
          {saved ? 'Remover da Estante' : 'Salvar na Estante'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { alignItems: 'center', padding: 22 },
  cover: { width: 180, height: 270, borderRadius: 12, marginBottom: 20 },
  placeholder: {
    backgroundColor: theme.colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: theme.colors.text,
    textAlign: 'center',
    fontFamily: theme.fontFamily,
  },
  author: {
    marginTop: 8,
    fontSize: 16,
    color: theme.colors.muted,
    textAlign: 'center',
    fontFamily: theme.fontFamily,
  },
  infoRow: { width: '100%', flexDirection: 'row', marginTop: 24, gap: 12 },
  infoItem: {
    flex: 1,
    minHeight: 82,
    borderRadius: 12,
    backgroundColor: theme.colors.surface,
    padding: 14,
  },
  infoLabel: { color: theme.colors.muted, fontSize: 13, fontFamily: theme.fontFamily },
  infoValue: {
    marginTop: 6,
    color: theme.colors.text,
    fontWeight: '700',
    fontFamily: theme.fontFamily,
  },
  saveButton: {
    marginTop: 24,
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: theme.colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  removeButton: { backgroundColor: theme.colors.danger },
  saveText: {
    color: theme.colors.surface,
    fontSize: 16,
    fontWeight: '700',
    fontFamily: theme.fontFamily,
  },
});
