// models/Task.js
import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    pet_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Pet",
      required: true,
    },
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    task_type: {
      type: String,
      required: true, // feeding, walk, grooming, vet, etc.
    },
    title: {
      type: String,
      required: true,
    },
    scheduled_time: {
      type: Date,
      required: true,
    },

    // ⏰ Reminder support
    reminder: {
      type: Date,
      default: null,
    },
    reminder_minutes: {
      type: Number,
      default: 0,
    },

    repeat_rule: {
      type: String,
      enum: ["daily", "weekly", "monthly", null],
      default: null,
    },

    notes: {
      type: String,
      default: null,
    },

    completed: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Task", taskSchema);
