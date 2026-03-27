import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Task, TaskPriority, TaskStatus } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-edit',
  imports: [FormsModule],
  templateUrl: './task-edit.html',
  styleUrl: './task-edit.css',
})
export class TaskEditComponent implements OnInit {
  task?: Task;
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
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly taskService: TaskService,
  ) {
    this.priorities = this.taskService.getPriorityOptions();
    this.statuses = this.taskService.getStatusOptions();
  }

  ngOnInit(): void {
    const taskId = Number(this.route.parent?.snapshot.paramMap.get('id'));
    const currentTask = this.taskService.getTaskById(taskId);

    if (!currentTask) {
      return;
    }

    this.task = currentTask;
    this.taskForm = {
      title: currentTask.title,
      description: currentTask.description,
      dueDate: currentTask.dueDate,
      status: currentTask.status,
      priority: currentTask.priority,
    };
  }

  cancel(): void {
    if (this.task) {
      void this.router.navigate(['/tasks', this.task.id, 'info']);
    }
  }

  updateTask(): void {
    if (!this.task || !this.taskForm.title || !this.taskForm.description || !this.taskForm.dueDate) {
      this.showValidationAlert = true;
      this.showSuccessAlert = false;
      return;
    }

    this.showValidationAlert = false;
    this.taskService.updateTask(this.task.id, this.taskForm);
    this.showSuccessAlert = true;

    setTimeout(() => {
      void this.router.navigate(['/tasks', this.task?.id, 'info']);
    }, 700);
  }
}
