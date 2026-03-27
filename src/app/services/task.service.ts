import { Injectable } from '@angular/core';
import { Task, TaskPriority, TaskStatus } from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tasks: Task[] = [
    {
      id: 1,
      title: 'Prepare investor pitch deck',
      description: 'Finalize the updated slides for the Monday investor presentation and review budget highlights.',
      dueDate: '2026-04-02',
      status: 'Pending',
      priority: 'High',
      createdAt: '2026-03-24',
    },
    {
      id: 2,
      title: 'Update onboarding checklist',
      description: 'Refine the new hire onboarding flow and confirm all access requests are documented properly.',
      dueDate: '2026-04-06',
      status: 'In Progress',
      priority: 'Medium',
      createdAt: '2026-03-22',
    },
    {
      id: 3,
      title: 'Archive completed support tickets',
      description: 'Clean up resolved tickets and prepare a short report for the operations review.',
      dueDate: '2026-03-30',
      status: 'Completed',
      priority: 'Low',
      createdAt: '2026-03-20',
    },
  ];

  getTasks(): Task[] {
    return [...this.tasks];
  }

  getTaskById(id: number): Task | undefined {
    return this.tasks.find((task) => task.id === id);
  }

  addTask(task: Omit<Task, 'id' | 'createdAt'>): Task {
    const newTask: Task = {
      ...task,
      id: this.getNextId(),
      createdAt: new Date().toISOString().slice(0, 10),
    };

    this.tasks = [...this.tasks, newTask];
    return newTask;
  }

  updateTask(id: number, updatedTask: Omit<Task, 'id' | 'createdAt'>): Task | undefined {
    let savedTask: Task | undefined;

    this.tasks = this.tasks.map((task) => {
      if (task.id !== id) {
        return task;
      }

      savedTask = {
        ...task,
        ...updatedTask,
        id: task.id,
        createdAt: task.createdAt,
      };

      return savedTask;
    });

    return savedTask;
  }

  deleteTask(id: number): boolean {
    const originalLength = this.tasks.length;
    this.tasks = this.tasks.filter((task) => task.id !== id);
    return this.tasks.length < originalLength;
  }

  toggleStatus(id: number): Task | undefined {
    let updatedTask: Task | undefined;

    this.tasks = this.tasks.map((task) => {
      if (task.id !== id) {
        return task;
      }

      const nextStatus: TaskStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
      updatedTask = { ...task, status: nextStatus };
      return updatedTask;
    });

    return updatedTask;
  }

  getStatusOptions(): TaskStatus[] {
    return ['Pending', 'In Progress', 'Completed'];
  }

  getPriorityOptions(): TaskPriority[] {
    return ['Low', 'Medium', 'High'];
  }

  private getNextId(): number {
    return this.tasks.length ? Math.max(...this.tasks.map((task) => task.id)) + 1 : 1;
  }
}
