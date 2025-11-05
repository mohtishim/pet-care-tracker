// models/Pet.js
import mongoose from "mongoose";

const petSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    type: { type: String, required: true }, // e.g., dog, cat
    age: { type: Number, default: null },
    image: { type: String, default: null }, // store URL or base64 string
  },
  { timestamps: true }
);

export default mongoose.model("Pet", petSchema);
