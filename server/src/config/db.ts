import mongoose from "mongoose";

const connectDB = async () => {
  const primaryURI = process.env.MONGODB_URI as string;
  const fallbackURI = "mongodb://127.0.0.1:27017/Veloura";

  try {
    const conn = await mongoose.connect(primaryURI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`MongoDB Connected (Atlas): ${conn.connection.host}`);
  } catch (error: any) {
    console.warn("\n⚠️  MongoDB Atlas Connection Notice:");
    console.warn("Your current IP is not whitelisted in MongoDB Atlas or Atlas is unreachable.");
    console.warn("Falling back to local MongoDB (mongodb://127.0.0.1:27017/Veloura)...\n");

    try {
      const fallbackConn = await mongoose.connect(fallbackURI);
      console.log(`MongoDB Connected (Local Fallback): ${fallbackConn.connection.host}`);
    } catch (fallbackError) {
      console.error("MongoDB Connection Failed (Both Atlas and Local)");
      console.error(error);
      process.exit(1);
    }
  }
};

export default connectDB;