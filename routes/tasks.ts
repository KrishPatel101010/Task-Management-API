import express, { Router } from "express";
import { jwtAuth, taskValidator } from "../middlewares/index.ts";
import {
  getTasks,
  getTaskById,
  addTask,
  updateTask,
  deleteTask,
} from "../controllers/index.ts";

const router: Router = express.Router();

router.get("/", jwtAuth, getTasks);
router.get("/:id", jwtAuth, getTaskById);
router.post("/", jwtAuth, taskValidator, addTask);
router.put("/:id", jwtAuth, taskValidator, updateTask);
router.delete("/:id", jwtAuth, deleteTask);

export default router;
