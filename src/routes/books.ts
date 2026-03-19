import { Router } from 'express';
import {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  patchBook,
  deleteBook,
  toggleAvailability,
  searchBooks,
  getGenres,
  getStats,
} from '../controllers/booksController';

const router = Router();

// Static routes first (must come before /:id to avoid conflicts)
router.get('/search', searchBooks);               // 8. Search by title/author
router.get('/genres', getGenres);                 // 9. List unique genres
router.get('/stats', getStats);                   // 10. Summary stats

// CRUD
router.get('/', getAllBooks);                     // 1. List all (with filters)
router.get('/:id', getBookById);                  // 2. Get by ID
router.post('/', createBook);                     // 3. Create
router.put('/:id', updateBook);                   // 4. Full update
router.patch('/:id', patchBook);                  // 5. Partial update
router.delete('/:id', deleteBook);                // 6. Delete
router.patch('/:id/availability', toggleAvailability); // 7. Toggle availability

export default router;
