import mongoose from "mongoose";
const dbConnection = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: "arvnd",
      
    });
    console.log("MongoDB connected");
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error}`);
    
  }
}

export default dbConnection;