import { Routes } from '@angular/router';
import { NewTaskComponent } from './Tasks/new-task/new-task.component';
import { TaskListComponent } from './Tasks/task-list/task-list.component';
import { TestComponent } from './test/test.component';
export const routes: Routes = [
  { path: 'new-task', component: NewTaskComponent },
  { path: 'tasks', component: TaskListComponent },
  { path: 'test', component: TestComponent },
];
