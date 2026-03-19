export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  year: number;
  available: boolean;
  rating: number | null;
}

export type CreateBookDto = Pick<Book, 'title' | 'author'> &
  Partial<Pick<Book, 'genre' | 'year' | 'rating'>>;

export type UpdateBookDto = Omit<Book, 'id'>;

export type PatchBookDto = Partial<Omit<Book, 'id'>>;
