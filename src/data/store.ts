import { v4 as uuidv4 } from 'uuid';
import { Book } from '../types/book';

// In-memory store — acts as our "database"
export const books: Book[] = [
  {
    id: uuidv4(),
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt',
    genre: 'Technology',
    year: 1999,
    available: true,
    rating: 4.8,
  },
  {
    id: uuidv4(),
    title: 'Clean Code',
    author: 'Robert C. Martin',
    genre: 'Technology',
    year: 2008,
    available: true,
    rating: 4.7,
  },
  {
    id: uuidv4(),
    title: 'Design Patterns',
    author: 'Gang of Four',
    genre: 'Technology',
    year: 1994,
    available: false,
    rating: 4.5,
  },
];

export { uuidv4 };
