import { Router } from "express";
import allTasksController from "../controller/allTasks.controller.js";
import addTaskController from "../controller/addTask.controller.js";
import editTaskController from "../controller/editTask.controller.js";
import deleteTaskController from "../controller/deleteTask.controller.js";
import deleteAllController from "../controller/deleteall.controller.js";

const router = Router()

router.get("/all" , allTasksController)
router.post("/add" , addTaskController)
router.patch("/update/:id" , editTaskController)
router.delete("/delete/:id", deleteTaskController)
router.get("/deleteall",deleteAllController)

export default router;