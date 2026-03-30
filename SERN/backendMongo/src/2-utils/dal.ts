import mongoose from "mongoose";
import { appConfig } from "./app-config";

// DAL = Data Access Layer — responsible for DB connection.
// With Mongoose, we don't need an execute() method like MySQL —
// queries are done through Mongoose Models directly (e.g. Movie.find()).
// The DAL's only job is to connect to MongoDB once on startup.

mongoose.connect(appConfig.mongoUri)
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.error("MongoDB connection failed:", err));

export default mongoose;
