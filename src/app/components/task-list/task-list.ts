import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule, RouterLink, DatePipe],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];

  constructor(private readonly taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  deleteTask(id: number): void {
    const confirmed = window.confirm('Are you sure you want to delete this task?');
    if (!confirmed) {
      return;
    }

    this.taskService.deleteTask(id);
    this.loadTasks();
  }

  toggleStatus(id: number): void {
    this.taskService.toggleStatus(id);
    this.loadTasks();
  }

  getPriorityBadgeClass(priority: Task['priority']): string {
    switch (priority) {
      case 'High':
        return 'text-bg-danger';
      case 'Medium':
        return 'text-bg-warning';
      default:
        return 'text-bg-success';
    }
  }

  getStatusBadgeClass(status: Task['status']): string {
    switch (status) {
      case 'Completed':
        return 'text-bg-success';
      case 'In Progress':
        return 'text-bg-info';
      default:
        return 'text-bg-secondary';
    }
  }

  private loadTasks(): void {
    this.tasks = this.taskService.getTasks();
  }
}
