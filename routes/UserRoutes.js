// routes/UserRoutes.js
import express from "express";
import { protect } from "../Middleware/AuthMiddleware.js";
import { me } from "../controller/UserController.js";

const router = express.Router();

router.get("/me", protect, me);

export default router;
