import mongoose from "mongoose";
import Book from "../models/Book.js";

export async function getBooks(req, res, next) {
  try {
    const books = await Book.find().lean();
    return res.status(200).json(books);
  } catch (e) {
    next(e);
  }
}

export async function getBookById(req, res, next) {
  try {
    const { book_id } = req.params;

    if (!mongoose.isValidObjectId(book_id)) {
      return res.status(404).json({ message: "Book not found" });
    }

    const book = await Book.findById(book_id).lean();

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    return res.status(200).json(book);
  } catch (e) {
    next(e);
  }
}

export async function patchBookById(req, res, next) {
  try {
    const { book_id } = req.params;

    if (!mongoose.isValidObjectId(book_id)) {
      return res.status(404).json({ message: "Book not found" });
    }

    const updated = await Book.findByIdAndUpdate(book_id, req.body, {
      new: true,
      runValidators: true,
    }).lean();

    if (!updated) {
      return res.status(404).json({ message: "Book not found" });
    }

    return res.status(200).json(updated);
  } catch (e) {
    next(e);
  }
}

export async function deleteBookById(req, res, next) {
  try {
    const { book_id } = req.params;

    if (!mongoose.isValidObjectId(book_id)) {
      return res.status(404).json({ message: "Book not found" });
    }

    const deleted = await Book.findByIdAndDelete(book_id).lean();

    if (!deleted) {
      return res.status(404).json({ message: "Book not found" });
    }

    return res.status(200).json(deleted);
  } catch (e) {
    next(e);
  }
}
