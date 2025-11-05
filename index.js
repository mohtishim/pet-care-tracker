// index.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./Config/db.js";
import authRoutes from "./routes/Authroutes.js";
import petRoutes from "./routes/PetRoutes.js";
import taskRoutes from "./routes/TaskRoutes.js";
import statsRoutes from "./routes/StatsRoutes.js";


dotenv.config();
const app = express();

// middlewares
app.use(cors());
app.use(express.json({ limit: "5mb" })); // allow larger payload for images if needed
app.use(express.urlencoded({ extended: true }));

// connect to DB
connectDB();

// routes
app.use("/api/auth", authRoutes);
app.use("/api/pets", petRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/stats", statsRoutes);




// health
app.get("/", (req, res) => res.send({ status: "ok", message: "Pet Website Backend" }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
