import { Component, effect, inject, signal } from '@angular/core';
import { TaskService } from '../task.service';
import { Task, TaskStatus } from '../task.model';

@Component({
  selector: 'app-task-list',
  imports: [],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent {
  filteredStatus = signal<string>('all');
  onStatusChange($event: Event) {
    const target = $event.target as HTMLSelectElement;
    this.filteredStatus.set(target.value);
  }
  constructor(private taskService: TaskService) {
    effect(() => {
      this.tasks = taskService.getTasks()();
    });
  }
  public tasks: Task[] = [];
  get message () {
    console.log("test")
    return "test"
  }
}
