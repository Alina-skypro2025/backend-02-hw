import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, minlength: 2, maxlength: 20, trim: true },
    author: { type: String, required: true, minlength: 2, maxlength: 20, trim: true },
    year: { type: Number, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Book", bookSchema, "books");
