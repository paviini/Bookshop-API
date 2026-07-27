const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  searchBooks,
  getBooksByCategory,
  availableBooks,
  outOfStockBooks,
  booksByPrice,
  latestBooks,
  updateStock
  
} = require("../controllers/bookController");

// Get all books
router.get("/", getBooks);

// Search books by title
router.get("/search/title", searchBooks);

// Get books by category
router.get("/category/:category", getBooksByCategory);

// Get available books
router.get("/available", availableBooks);

// Get out of stock books
router.get("/out-of-stock", outOfStockBooks);

// Get books by price range
router.get("/price", booksByPrice);

// Get latest books
router.get("/latest", latestBooks);

// Update stock of a book
router.put("/stock/:id", updateStock);

// Get one book
router.get("/:id", getBookById);

// Add new book
router.post("/", protect, createBook);

// Update book
router.put("/:id", protect, updateBook);

// Delete book
router.delete("/:id", protect, deleteBook);

module.exports = router;