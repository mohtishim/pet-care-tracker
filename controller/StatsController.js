// controller/StatsController.js
import Pet from "../models/Pet.js";
import Task from "../models/Task.js";

export const getStats = async (req, res) => {
  try {
    const userId = req.user._id;

    // 🐾 Count pets of the logged-in user
    const pet_count = await Pet.countDocuments({ user_id: userId });

    // 📋 Fetch all tasks for this user
    const allTasks = await Task.find({ user_id: userId });

    const total_tasks = allTasks.length;
    const completed_tasks = allTasks.filter((t) => t.completed).length;
    const upcoming_count = allTasks.filter(
      (t) => !t.completed && new Date(t.scheduled_time) > new Date()
    ).length;

    // 📊 Count tasks by type for charts
    const tasks_by_type = allTasks.reduce((acc, task) => {
      acc[task.task_type] = (acc[task.task_type] || 0) + 1;
      return acc;
    }, {});

    const pending_tasks = total_tasks - completed_tasks;

    res.json({
      pet_count,
      total_tasks,
      completed_tasks,
      upcoming_count,
      pending_tasks,
      tasks_by_type,
    });
  } catch (error) {
    console.error("Error fetching stats:", error);
    res.status(500).json({ message: "Failed to fetch stats" });
  }
};
