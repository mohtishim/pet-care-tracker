// routes/PetRoutes.js
import express from "express";
import {
  createPet,
  getPets,
  getPet,
  updatePet,
  deletePet,
} from "../controller/PetController.js";
import { protect } from "../Middleware/AuthMiddleware.js";

const router = express.Router();

router.use(protect); // protect all pet routes

router.route("/").post(createPet).get(getPets);
router.route("/:id").get(getPet).patch(updatePet).delete(deletePet);

export default router;
