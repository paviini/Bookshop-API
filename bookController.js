const Book = require("../models/Book");

// Get all books
const getBooks = async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get a single book by ID
const getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.json(book);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a new book
const createBook = async (req, res) => {
    try {
        const book = await Book.create(req.body);
        res.status(201).json(book);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update a book
const updateBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });

        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.json(book);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete a book
const deleteBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.json({ message: "Book deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Search books by title
const searchBooks = async (req, res) => {
    try {
        const title = req.query.title;

        const books = await Book.find({
            title: { $regex: title, $options: "i" }
        });

        res.json(books);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get books by category
const getBooksByCategory = async (req, res) => {
    try {
        const books = await Book.find({
            category: req.params.category
        });

        res.json(books);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get available books (stock > 0)
const availableBooks = async (req, res) => {
    try {
        const books = await Book.find({
            stock: { $gt: 0 }
        });

        res.json(books);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get out of stock books (stock = 0)
const outOfStockBooks = async (req, res) => {
    try {
        const books = await Book.find({
            stock: 0
        });

        res.json(books);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get books by price
const booksByPrice = async (req, res) => {
    try {

        const max = Number(req.query.max);

        const books = await Book.find({
            price: { $lte: max }
        });

        res.json(books);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get latest books
const latestBooks = async (req, res) => {
    try {

        const books = await Book.find().sort({
            publishedYear: -1
        });

        res.json(books);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update stock of a book
const updateStock = async (req, res) => {
    try {

        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        book.stock = req.body.stock;

        await book.save();

        res.json(book);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
module.exports = {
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
};