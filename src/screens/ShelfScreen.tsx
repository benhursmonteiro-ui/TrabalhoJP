import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useShelf } from '../context/ShelfContext';
import { ShelfStackParamList } from '../navigation/RootNavigator';
import { theme } from '../theme';

type Props = NativeStackScreenProps<ShelfStackParamList, 'Shelf'>;

export function ShelfScreen({ navigation }: Props) {
  const { books, loading } = useShelf();

  if (loading) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyText}>Carregando estante...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={[...books].reverse()}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={books.length ? styles.list : styles.emptyList}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
            onPress={() => navigation.navigate('Notes', { bookId: item.id })}
          >
            {item.formats['image/jpeg'] ? (
              <Image
                source={{ uri: item.formats['image/jpeg'] }}
                style={styles.cover}
              />
            ) : (
              <View style={[styles.cover, styles.coverPlaceholder]}>
                <Ionicons name="book-outline" size={34} color={theme.colors.placeholder} />
              </View>
            )}
            <View style={styles.cardInfo}>
              <Text numberOfLines={2} style={styles.title}>{item.title}</Text>
              <Text numberOfLines={1} style={styles.author}>
                {item.authors[0]?.name ?? 'Autor desconhecido'}
              </Text>
              {item.note ? (
                <View style={styles.noteBadge}>
                  <Ionicons name="document-text-outline" size={14} color="#7C4DFF" />
                  <Text style={styles.noteBadgeText}>Nota salva</Text>
                </View>
              ) : null}
            </View>
            <Ionicons name="chevron-forward" size={22} color={theme.colors.muted} />
          </Pressable>
        )}
        ListEmptyComponent={
          <View style={styles.centered}>
            <View style={styles.emptyIcon}>
              <Ionicons name="library-outline" size={54} color={theme.colors.primary} />
            </View>
            <Text style={styles.emptyTitle}>Sua estante está vazia</Text>
            <Text style={styles.emptyText}>
              Explore os livros e salve seus favoritos aqui.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  list: { padding: 16 },
  emptyList: { flexGrow: 1 },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  emptyIcon: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#EEE8FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    marginTop: 18,
    fontSize: 20,
    fontWeight: '800',
    color: theme.colors.text,
    fontFamily: theme.fontFamily,
  },
  emptyText: {
    marginTop: 8,
    color: theme.colors.muted,
    textAlign: 'center',
    fontFamily: theme.fontFamily,
  },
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
  noteBadge: { marginTop: 8, flexDirection: 'row', alignItems: 'center', gap: 4 },
  noteBadgeText: {
    color: theme.colors.primary,
    fontSize: 12,
    fontWeight: '700',
    fontFamily: theme.fontFamily,
  },
});
