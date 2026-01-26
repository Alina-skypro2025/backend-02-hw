import express from "express";
import cors from "cors";

import { logger } from "./middlewares/logger.js";
import { notFound } from "./middlewares/notFound.js";
import { errorHandler } from "./middlewares/errorHandler.js";

import { usersRouter } from "./routes/users.routes.js";
import { booksRouter } from "./routes/books.routes.js";

export const app = express();

app.use(express.json());
app.use(logger);

const origins = (process.env.CORS_ORIGIN || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: origins.length ? origins : true,
  })
);

app.use("/users", usersRouter);
app.use("/books", booksRouter);

app.use(notFound);
app.use(errorHandler);
