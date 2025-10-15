import { TaskRepository } from "../domain/TaskRepository";
import { Task } from "../domain/Task";

export class GetAllTasksUseCase {
  constructor(private taskRepo: TaskRepository) {}

  async execute(): Promise<Task[]> {
    return await this.taskRepo.findAll();
  }
}
