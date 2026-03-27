import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-detail',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, DatePipe],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css',
})
export class TaskDetailComponent implements OnInit {
  task?: Task;
  taskId = 0;
  invalidTask = false;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly taskService: TaskService,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.taskId = Number(params.get('id'));
      this.task = this.taskService.getTaskById(this.taskId);
      this.invalidTask = !this.task;

      if (!this.task) {
        window.alert('Invalid task ID. Redirecting to the task list.');
        void this.router.navigate(['/tasks']);
      }
    });
  }

  getStatusBadgeClass(): string {
    switch (this.task?.status) {
      case 'Completed':
        return 'text-bg-success';
      case 'In Progress':
        return 'text-bg-info';
      default:
        return 'text-bg-secondary';
    }
  }
}
