import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { fetchBooks } from '../services/booksApi';
import { ExploreStackParamList } from '../navigation/RootNavigator';
import { Book } from '../types/Book';
import { theme } from '../theme';

type Props = NativeStackScreenProps<ExploreStackParamList, 'Explore'>;

export function ExploreScreen({ navigation }: Props) {
  const [books, setBooks] = useState<Book[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadBooks = async () => {
    setLoading(true);
    setError(false);
    try {
      setBooks(await fetchBooks());
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const filtered = books
    .filter((book) => book.title.toLowerCase().includes(search.toLowerCase()))
    .reverse();

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.statusText}>Carregando livros...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Ionicons name="cloud-offline-outline" size={48} color={theme.colors.danger} />
        <Text style={styles.statusText}>Não foi possível carregar os livros.</Text>
        <Pressable style={styles.retryButton} onPress={loadBooks}>
          <Text style={styles.retryText}>Tentar novamente</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color={theme.colors.muted} />
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Buscar por título"
          style={styles.searchInput}
        />
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
            onPress={() => navigation.navigate('Details', { book: item })}
          >
            {item.formats['image/jpeg'] ? (
              <Image
                source={{ uri: item.formats['image/jpeg'] }}
                style={styles.cover}
              />
            ) : (
              <View style={[styles.cover, styles.coverPlaceholder]}>
                <Ionicons name="book-outline" size={38} color={theme.colors.placeholder} />
              </View>
            )}
            <View style={styles.cardInfo}>
              <Text numberOfLines={2} style={styles.title}>{item.title}</Text>
              <Text numberOfLines={1} style={styles.author}>
                {item.authors[0]?.name ?? 'Autor desconhecido'}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={22} color={theme.colors.muted} />
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={styles.statusText}>Nenhum livro encontrado.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  statusText: {
    marginTop: 12,
    color: theme.colors.muted,
    textAlign: 'center',
    fontFamily: theme.fontFamily,
  },
  searchBox: {
    margin: 16,
    marginBottom: 8,
    paddingHorizontal: 14,
    height: 48,
    borderRadius: 12,
    backgroundColor: theme.colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: theme.colors.text,
    fontFamily: theme.fontFamily,
  },
  list: { padding: 16, paddingTop: 8 },
  card: {
    minHeight: 112,
    marginBottom: 12,
    padding: 10,
    borderRadius: 14,
    backgroundColor: theme.colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
  },
  pressed: { opacity: 0.75 },
  cover: { width: 72, height: 92, borderRadius: 8 },
  coverPlaceholder: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#EEE' },
  cardInfo: { flex: 1, marginHorizontal: 12 },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
    fontFamily: theme.fontFamily,
  },
  author: {
    marginTop: 7,
    color: theme.colors.muted,
    fontFamily: theme.fontFamily,
  },
  retryButton: {
    marginTop: 16,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: theme.colors.primary,
  },
  retryText: { color: theme.colors.surface, fontWeight: '700', fontFamily: theme.fontFamily },
});
