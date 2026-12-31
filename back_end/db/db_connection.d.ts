import type { Connection } from "mongoose";

declare function connectDB(): Promise<Connection>;

export default connectDB;
