import app from "./app";
import connectDB from "../db/db_connection";
import dotenv from "dotenv";
import dns from "node:dns";

dns.setServers(["8.8.8.8","1.1.1.1"]);
dotenv.config();

const bootstrap = async () => {
    try {
        await connectDB();
        await app.startServer();
    }
    catch (error) {
        console.error("Error starting the server:", error);
        process.exit(1);
    }
};

bootstrap();