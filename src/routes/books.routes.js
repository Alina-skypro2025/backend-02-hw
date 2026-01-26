import { Router } from "express";
import {
  getBooks,
  getBookById,
  patchBookById,
  deleteBookById,
} from "../controllers/books.controller.js";

export const booksRouter = Router();

booksRouter.get("/", getBooks);
booksRouter.get("/:book_id", getBookById);
booksRouter.patch("/:book_id", patchBookById);
booksRouter.delete("/:book_id", deleteBookById);
