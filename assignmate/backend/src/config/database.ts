import mongoose from "mongoose";

const INITIAL_RETRY_DELAY_MS = 1000;
const MAX_RETRY_DELAY_MS = 30000;

const delay = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

mongoose.connection.on("disconnected", () => {
  console.warn("Database connection lost; Mongoose will attempt to reconnect");
});

mongoose.connection.on("connected", () => {
  console.log("Database connection established");
});

export const connectDB = async () => {
  const mongoUrl =
    process.env.MONGODB_URI || "mongodb://localhost:27017/assigntantra";

  let attempt = 1;
  while (true) {
    try {
      await mongoose.connect(mongoUrl, {
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 10000,
      });
      return;
    } catch (error) {
      const retryDelay = Math.min(
        INITIAL_RETRY_DELAY_MS * 2 ** (attempt - 1),
        MAX_RETRY_DELAY_MS
      );
      console.warn(
        `Database connection attempt ${attempt} failed; retrying in ${retryDelay}ms`,
        error instanceof Error ? error.message : error
      );
      await delay(retryDelay);
      attempt += 1;
    }
  }
};
