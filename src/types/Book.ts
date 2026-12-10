export type Author = {
  name: string;
};

export type Book = {
  id: number;
  title: string;
  authors: Author[];
  languages: string[];
  download_count: number;
  formats: {
    'image/jpeg'?: string;
  };
};

export type SavedBook = Book & {
  note?: string;
};
