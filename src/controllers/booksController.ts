import { Request, Response, NextFunction } from 'express';
import { books, uuidv4 } from '../data/store';
import { CreateBookDto, UpdateBookDto, PatchBookDto } from '../types/book';

// Helper for consistent success responses
const ok = (res: Response, data: unknown, status = 200): void => {
  res.status(status).json({ success: true, data });
};

// 1. GET /books — list all books (supports ?genre= and ?available= filters)
export const getAllBooks = (req: Request, res: Response): void => {
  const { genre, available } = req.query as Record<string, string>;
  let result = [...books];

  if (genre) {
    result = result.filter((b) => b.genre.toLowerCase() === genre.toLowerCase());
  }
  if (available !== undefined) {
    result = result.filter((b) => b.available === (available === 'true'));
  }

  ok(res, { total: result.length, books: result });
};

// 2. GET /books/:id — get a single book
export const getBookById = (req: Request, res: Response, next: NextFunction): void => {
  const book = books.find((b) => b.id === req.params.id);
  if (!book) return next({ status: 404, message: 'Book not found' });
  ok(res, book);
};

// 3. POST /books — create a new book
export const createBook = (req: Request, res: Response, next: NextFunction): void => {
  const { title, author, genre, year, rating } = req.body as CreateBookDto;

  if (!title || !author) {
    return next({ status: 400, message: 'title and author are required' });
  }

  const book = {
    id: uuidv4(),
    title,
    author,
    genre: genre ?? 'Uncategorized',
    year: year ?? new Date().getFullYear(),
    available: true,
    rating: rating ?? null,
  };

  books.push(book);
  ok(res, book, 201);
};

// 4. PUT /books/:id — full update
export const updateBook = (req: Request, res: Response, next: NextFunction): void => {
  const index = books.findIndex((b) => b.id === req.params.id);
  if (index === -1) return next({ status: 404, message: 'Book not found' });

  const { title, author, genre, year, available, rating } = req.body as UpdateBookDto;
  if (!title || !author) {
    return next({ status: 400, message: 'title and author are required' });
  }

  books[index] = { ...books[index], title, author, genre, year, available, rating };
  ok(res, books[index]);
};

// 5. PATCH /books/:id — partial update
export const patchBook = (req: Request, res: Response, next: NextFunction): void => {
  const index = books.findIndex((b) => b.id === req.params.id);
  if (index === -1) return next({ status: 404, message: 'Book not found' });

  books[index] = { ...books[index], ...(req.body as PatchBookDto) };
  ok(res, books[index]);
};

// 6. DELETE /books/:id — delete a book
export const deleteBook = (req: Request, res: Response, next: NextFunction): void => {
  const index = books.findIndex((b) => b.id === req.params.id);
  if (index === -1) return next({ status: 404, message: 'Book not found' });

  books.splice(index, 1);
  ok(res, { message: 'Book deleted successfully' });
};

// 7. PATCH /books/:id/availability — toggle availability
export const toggleAvailability = (req: Request, res: Response, next: NextFunction): void => {
  const book = books.find((b) => b.id === req.params.id);
  if (!book) return next({ status: 404, message: 'Book not found' });

  book.available = !book.available;
  ok(res, book);
};

// 8. GET /books/search?q= — search by title or author
export const searchBooks = (req: Request, res: Response, next: NextFunction): void => {
  const { q } = req.query as Record<string, string>;
  if (!q) return next({ status: 400, message: 'Query param "q" is required' });

  const query = q.toLowerCase();
  const result = books.filter(
    (b) =>
      b.title.toLowerCase().includes(query) ||
      b.author.toLowerCase().includes(query)
  );

  ok(res, { total: result.length, books: result });
};

// 9. GET /books/genres — list all unique genres
export const getGenres = (_req: Request, res: Response): void => {
  const genres = [...new Set(books.map((b) => b.genre))];
  ok(res, { genres });
};

// 10. GET /books/stats — summary stats
export const getStats = (_req: Request, res: Response): void => {
  const total = books.length;
  const available = books.filter((b) => b.available).length;
  const ratings = books.filter((b) => b.rating !== null).map((b) => b.rating as number);
  const avgRating =
    ratings.length
      ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(2)
      : null;

  ok(res, { total, available, unavailable: total - available, avgRating });
};
