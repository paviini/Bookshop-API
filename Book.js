const mongoose = require("mongoose");
const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  author: {
    type: String,
    required: true,
  },

  category: {
    type: String,
    required: true,
  },

  price: {
    type: Number,
    required: true,
  },

  stock: {
    type: Number,
    required: true,
    default: 0,
  },

  publishedYear: {
    type: Number,
  },

  description: {
    type: String,
  },
});
const Book = mongoose.model("Book", bookSchema);
module.exports = Book;