import mongoose from "mongoose";

const connectDB = async () => {
    const mongoUri = process.env.DATABASE_URL;
    if (!mongoUri) {
        throw new Error("DATABASE_URL is not set");
    }

    const { connection } = await mongoose.connect(mongoUri);
    console.log(`MongoDB connected: ${connection.host}`);
    return connection;
};

export default connectDB;