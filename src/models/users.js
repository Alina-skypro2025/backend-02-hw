import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, minlength: 2, maxlength: 20, trim: true },
    lastName: { type: String, required: true, minlength: 2, maxlength: 20, trim: true },
    username: { type: String, required: true, minlength: 5, maxlength: 5, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema, "users");
