import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import { connectionToMongoDB } from "./db/connectToDB.js";

connectionToMongoDB()
  .then(() => {
    app.listen(process.env.PORT || 4000, () => {
      console.log(`Server running on port: ${process.env.PORT || 4000}`);
    });

    app.on("error", (error) => {
      console.error("Error occurred while connecting to Mongo: ", error);
    });
  })
  .catch((err) => {
    console.error("Error occurred: ", err);
  });
