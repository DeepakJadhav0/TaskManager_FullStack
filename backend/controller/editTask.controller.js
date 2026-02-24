import db from "../config/db.config.js";

const editTaskController = async (req, res) => {
  const id = req.params.id;
  const usertask = req.body;

  console.log("Task ID:", id, "Updated data:", usertask);

  if (!usertask || !usertask.task) {
    return res.status(400).json({ message: "Task is required" });
  }

  try {
    // Use ?? null to avoid undefined
    const [updateResult] = await db.execute(
      "UPDATE task SET task = ? WHERE id = ?",
      [usertask.task ?? null, id]
    );

    if (updateResult.affectedRows === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    const [task] = await db.execute("SELECT * FROM task");

    res.status(200).json({
      message: "Task updated successfully",
      task, 
    });
  } catch (error) {
    console.error("Error updating task:", error.message);
    res.status(500).json({ message: "Error updating task" });
  }
};

export default editTaskController;