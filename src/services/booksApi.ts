import { Book } from '../types/Book';

const API_URL = 'https://gutendex.com/books/';

export async function fetchBooks(): Promise<Book[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Erro HTTP ${response.status}`);
  }

  const data = await response.json();
  return data.results as Book[];
}
