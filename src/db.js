import mongoose from "mongoose";

export async function connectDb() {
  const url = process.env.MONGO_URL;
  if (!url) throw new Error("MONGO_URL is not set in .env");

  await mongoose.connect(url);
  console.log("MongoDB connected to:", mongoose.connection.name);
}
