import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

export async function connectionToMongoDB() {
  try {
    const connectionResponse = await mongoose.connect(
      `${process.env.MONGO_URL}/${DB_NAME}`,
    );
    console.log(
      "Mongo DB connection successful: ",
      connectionResponse.connection.host,
    );
  } catch (error) {
    console.error("Mongo DB connection failed: ", error);
    process.exit(1);
  }
}
