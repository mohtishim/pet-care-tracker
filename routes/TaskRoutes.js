// routes/TaskRoutes.js
import express from "express";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} from "../controller/TaskController.js";
import { protect } from "../Middleware/AuthMiddleware.js";

const router = express.Router();

// 🔐 Protect all task routes
router.use(protect);

// 🧩 Routes
router.route("/")
  .post(createTask)   // Create new task
  .get(getTasks);     // Get all tasks of logged-in user

router.route("/:id")
  .put(updateTask)    // Update or mark complete
  .delete(deleteTask); // Delete task

export default router;
