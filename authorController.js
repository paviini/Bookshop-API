const Author = require("../models/Author");

// Get all authors
const getAuthors = async (req, res) => {
    try {
        const authors = await Author.find();
        res.json(authors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get author by ID
const getAuthorById = async (req, res) => {
    try {
        const author = await Author.findById(req.params.id);

        if (!author) {
            return res.status(404).json({ message: "Author not found" });
        }

        res.json(author);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Add new author
const createAuthor = async (req, res) => {
    try {
        const author = await Author.create(req.body);
        res.status(201).json(author);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update author
const updateAuthor = async (req, res) => {
    try {
        const author = await Author.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!author) {
            return res.status(404).json({ message: "Author not found" });
        }

        res.json(author);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete author
const deleteAuthor = async (req, res) => {
    try {
        const author = await Author.findByIdAndDelete(req.params.id);

        if (!author) {
            return res.status(404).json({ message: "Author not found" });
        }

        res.json({ message: "Author deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAuthors,
    getAuthorById,
    createAuthor,
    updateAuthor,
    deleteAuthor
};