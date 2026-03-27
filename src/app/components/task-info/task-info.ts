import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-info',
  imports: [DatePipe],
  templateUrl: './task-info.html',
  styleUrl: './task-info.css',
})
export class TaskInfoComponent implements OnInit {
  task?: Task;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly taskService: TaskService,
  ) {}

  ngOnInit(): void {
    const parentId = Number(this.route.parent?.snapshot.paramMap.get('id'));
    this.task = this.taskService.getTaskById(parentId);
  }
}
