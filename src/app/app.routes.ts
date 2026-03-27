import { Routes } from '@angular/router';
import { TaskAddComponent } from './components/task-add/task-add';
import { TaskDetailComponent } from './components/task-detail/task-detail';
import { TaskEditComponent } from './components/task-edit/task-edit';
import { TaskInfoComponent } from './components/task-info/task-info';
import { TaskListComponent } from './components/task-list/task-list';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'tasks',
  },
  {
    path: 'tasks',
    component: TaskListComponent,
  },
  {
    path: 'tasks/new',
    component: TaskAddComponent,
  },
  {
    path: 'tasks/:id',
    component: TaskDetailComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'info',
      },
      {
        path: 'info',
        component: TaskInfoComponent,
      },
      {
        path: 'edit',
        component: TaskEditComponent,
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'tasks',
  },
];
