import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TaskPriority, TaskStatus } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-add',
  imports: [FormsModule],
  templateUrl: './task-add.html',
  styleUrl: './task-add.css',
})
export class TaskAddComponent {
  showValidationAlert = false;
  showSuccessAlert = false;
  priorities: TaskPriority[] = [];
  statuses: TaskStatus[] = [];

  taskForm = {
    title: '',
    description: '',
    dueDate: '',
    status: 'Pending' as TaskStatus,
    priority: 'Medium' as TaskPriority,
  };

  constructor(
    private readonly taskService: TaskService,
    private readonly router: Router,
  ) {
    this.priorities = this.taskService.getPriorityOptions();
    this.statuses = this.taskService.getStatusOptions();
  }

  cancel(): void {
    void this.router.navigate(['/tasks']);
  }

  addTask(): void {
    if (!this.taskForm.title || !this.taskForm.description || !this.taskForm.dueDate) {
      this.showValidationAlert = true;
      this.showSuccessAlert = false;
      return;
    }

    this.showValidationAlert = false;
    this.taskService.addTask(this.taskForm);
    this.showSuccessAlert = true;

    setTimeout(() => {
      void this.router.navigate(['/tasks']);
    }, 700);
  }
}
