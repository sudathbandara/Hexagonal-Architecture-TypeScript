import { TaskRepository } from "../domain/TaskRepository";
import { Task } from "../domain/Task";
import { randomUUID } from "crypto";

export class CreateTaskUseCase {
  constructor(private taskRepo: TaskRepository) {}

  async execute(title: string): Promise<Task> {
    const task = new Task(randomUUID(), title, false);
    return await this.taskRepo.save(task);
  }
}
