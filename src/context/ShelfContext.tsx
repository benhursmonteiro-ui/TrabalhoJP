import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { SavedBook } from '../types/Book';

const STORAGE_KEY = '@minha_estante:livros';

type ShelfContextValue = {
  books: SavedBook[];
  loading: boolean;
  saveBook: (book: SavedBook) => Promise<void>;
  removeBook: (bookId: number) => Promise<void>;
  isSaved: (bookId: number) => boolean;
  saveNote: (bookId: number, note: string) => Promise<void>;
};

const ShelfContext = createContext<ShelfContextValue | null>(null);

export function ShelfProvider({ children }: { children: React.ReactNode }) {
  const [books, setBooks] = useState<SavedBook[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((value) => setBooks(value ? JSON.parse(value) : []))
      .catch(() => setBooks([]))
      .finally(() => setLoading(false));
  }, []);

  const persist = async (nextBooks: SavedBook[]) => {
    setBooks(nextBooks);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextBooks));
  };

  const saveBook = async (book: SavedBook) => {
    if (books.some((item) => item.id === book.id)) return;
    await persist([...books, book]);
  };

  const removeBook = async (bookId: number) => {
    await persist(books.filter((book) => book.id !== bookId));
  };

  const isSaved = (bookId: number) => books.some((book) => book.id === bookId);

  const saveNote = async (bookId: number, note: string) => {
    await persist(
      books.map((book) => (book.id === bookId ? { ...book, note } : book)),
    );
  };

  return (
    <ShelfContext.Provider
      value={{ books, loading, saveBook, removeBook, isSaved, saveNote }}
    >
      {children}
    </ShelfContext.Provider>
  );
}

export function useShelf() {
  const context = useContext(ShelfContext);
  if (!context) throw new Error('useShelf deve ser usado dentro de ShelfProvider');
  return context;
}
