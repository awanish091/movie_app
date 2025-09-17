import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import path from "path";

// file imports
import connectDB from "./config/db.js";
import { urlencoded } from "express";
import userRoutes from "./routes/userRoutes.js";

// configuration
dotenv.config();
connectDB();

const app = express();

// middleware
app.use(express.json());
app.use(urlencoded({ extended: true }));
app.use(cookieParser());

const PORT = process.env.PORT || 3000;

// routes
app.use("/api/v1/user", userRoutes);

// listen
app.listen(PORT, () => console.log(`server is running on the port ${PORT})`));
