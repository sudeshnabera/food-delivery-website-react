import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://sudeshnabera:Sudeshna2266@cluster0.cgjb3et.mongodb.net/food-delivery-react-app", {
    });
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
  }
};