import dns from "dns";
import mongoose from "mongoose";

// Kuch networks ka DNS Atlas (mongodb+srv) ka address resolve nahi karta
dns.setServers(["8.8.8.8", "1.1.1.1"]);

// Dev me hot reload par baar baar naya connection na bane
const cache = globalThis._mongoose || (globalThis._mongoose = { conn: null, promise: null });

export async function connectDB() {
  if (cache.conn) return cache.conn;

  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI .env.local me set nahi hai");

  if (!cache.promise) {
    cache.promise = mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  }

  try {
    cache.conn = await cache.promise;
  } catch (err) {
    cache.promise = null;
    throw err;
  }
  return cache.conn;
}