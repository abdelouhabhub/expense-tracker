import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI!;
if (!MONGO_URI) {
  throw new Error("MONGO_URI is not defined in .env.local file");
}

let cached: typeof mongoose | null = null;

export default async function connectDB(): Promise<typeof mongoose> {
  if (cached) {
    return cached;
  }

  try {
    const db = await mongoose.connect(MONGO_URI);
    cached = db;
    console.log("✅ Connected to MongoDB");
    return db;
  } catch (error) {
    console.error("❌ Failed to connect to MongoDB:", error);
    throw error;
  }
}