// controllers/TaskController.js
import Task from "../models/Task.js";
import Pet from "../models/Pet.js";

// 📌 Create Task
export const createTask = async (req, res) => {
  try {
    const {
      pet_id,
      task_type,
      title,
      scheduled_time,
      repeat_rule,
      notes,
      reminder,
      reminder_minutes,
    } = req.body;

    if (!pet_id || !task_type || !title || !scheduled_time)
      return res.status(400).json({ detail: "Missing required fields" });

    // 🐶 Verify pet exists and belongs to user
    const pet = await Pet.findById(pet_id);
    if (!pet) return res.status(404).json({ detail: "Pet not found" });
    if (pet.user_id.toString() !== req.user._id.toString())
      return res.status(403).json({ detail: "Not authorized for this pet" });

    // ⏰ Calculate reminder time
    let reminderTime = null;
    if (reminder_minutes && scheduled_time) {
      reminderTime = new Date(
        new Date(scheduled_time).getTime() - reminder_minutes * 60000
      );
    } else if (reminder) {
      reminderTime = new Date(reminder);
    }

    // 🧩 Create and save task
    const task = await Task.create({
      pet_id,
      user_id: req.user._id,
      task_type,
      title,
      scheduled_time: new Date(scheduled_time),
      repeat_rule: repeat_rule || null,
      notes: notes || null,
      reminder: reminderTime,
      reminder_minutes: reminder_minutes || 0,
      completed: false,
    });

    res.status(201).json({ message: "Task created successfully", task });
  } catch (error) {
    console.error("Error creating task:", error);
    res.status(500).json({ detail: error.message });
  }
};

// 📌 Get All Tasks for User
export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user_id: req.user._id })
      .populate("pet_id", "name")
      .sort({ scheduled_time: 1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

// 📌 Update Task (mark complete / edit)
export const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ detail: "Task not found" });
    if (task.user_id.toString() !== req.user._id.toString())
      return res.status(403).json({ detail: "Not authorized" });

    const {
      title,
      scheduled_time,
      repeat_rule,
      notes,
      completed,
      reminder,
      reminder_minutes,
    } = req.body;

    if (title !== undefined) task.title = title;
    if (scheduled_time !== undefined)
      task.scheduled_time = new Date(scheduled_time);
    if (repeat_rule !== undefined) task.repeat_rule = repeat_rule;
    if (notes !== undefined) task.notes = notes;
    if (completed !== undefined) task.completed = completed;

    // Update reminder and recalculate if minutes changed
    if (reminder_minutes !== undefined) {
      task.reminder_minutes = reminder_minutes;
      if (task.scheduled_time && reminder_minutes > 0) {
        task.reminder = new Date(
          new Date(task.scheduled_time).getTime() - reminder_minutes * 60000
        );
      }
    } else if (reminder !== undefined) {
      task.reminder = reminder ? new Date(reminder) : null;
    }

    await task.save();
    res.json({ message: "Task updated", task });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

// 📌 Delete Task
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ detail: "Task not found" });
    if (task.user_id.toString() !== req.user._id.toString())
      return res.status(403).json({ detail: "Not authorized" });

    await task.deleteOne();
    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};
