import { Component, ElementRef, OnInit, viewChild, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../task.service';
import { TaskListComponent } from "../task-list/task-list.component";
@Component({
  selector: 'app-new-task',
  imports: [FormsModule, TaskListComponent],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css'
})
export class NewTaskComponent implements OnInit{
  
  private formRef = viewChild<ElementRef<HTMLFormElement>>('form');
  constructor(private taskService: TaskService) {}
  ngOnInit(): void {
    console.log
  }
  onSubmit( title: string, description: string) {
    this.taskService.addTask(title, description);
    this.formRef()?.nativeElement.reset();
  }

  get message () {
    console.log("this is the Get Messages");
    return "test ";
  }
}
