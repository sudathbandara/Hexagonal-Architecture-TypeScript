import express from "express";
import { InMemoryTaskRepository } from "../../db/InMemoryTaskRepository";
import { CreateTaskUseCase } from "../../../application/CreateTaskUseCase";
import { GetAllTasksUseCase } from "../../../application/GetAllTasksUseCase";

const router = express.Router();
const repo = new InMemoryTaskRepository();

const createTaskUseCase = new CreateTaskUseCase(repo);
const getAllTasksUseCase = new GetAllTasksUseCase(repo);

router.post("/", async (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ message: "Title required" });

  const task = await createTaskUseCase.execute(title);
  res.status(201).json(task);
});

router.get("/", async (_req, res) => {
  const tasks = await getAllTasksUseCase.execute();
  res.json(tasks);
});

export default router;
