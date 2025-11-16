import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () => console.log("Database Connected"));
    await mongoose.connect(process.env.MONGODB_URL, {
      // optional settings can go here
    });
  } catch (error) {
    console.log("DB connection error:", error.message || error);
    process.exit(1);
  }
};
