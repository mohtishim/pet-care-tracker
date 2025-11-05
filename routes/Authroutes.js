// routes/Authroutes.js
import express from "express";
import { signup, login, me } from "../controller/UserController.js";
import { protect } from "../Middleware/AuthMiddleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/me", protect, me);

export default router;
