import { Injectable, Signal, signal } from '@angular/core';
import { Task } from './task.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks = signal<Task[]>([]);
  private tasksSubject = new BehaviorSubject<Task[]>([]);

  constructor() { }

  getTasks(): Signal<Task[]> {
    return this.tasks.asReadonly();
  }
  
  addTask(title: string , description: string): void {
    this.tasks.update(tasks => [...tasks, { id: tasks.length + 1, title, description, status: 'Open' }]);
  }


  updateTask(task: Task): void {
    this.tasks.update(tasks => tasks.map(t => t.id === task.id ? task : t));
  }

  deleteTask(id: number): void {
    this.tasks.update(tasks => tasks.filter(t => t.id !== id));
  } 
}
