import { Component, ElementRef, EventEmitter, Output, ViewChild, viewChild } from '@angular/core';
import { ButtonComponent } from "../../shared/button/button.component";
import { FormsModule } from '@angular/forms';
import { FormTitleComponent } from "../../shared/form-title/form-title.component";
import { ContactMe } from '../contactMe.model';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-contact-me',
  imports: [ButtonComponent, FormsModule, FormTitleComponent, JsonPipe],
  templateUrl: './contact-me.component.html',
  styleUrl: './contact-me.component.css'
})
export class ContactMeComponent {
  // @ViewChild('formTemplate') formTemplate!: HTMLFormElement;
  // will be initialized after the view is initialized, so can't use it in the constructor
  // @ViewChild('formTemplate') formTemplate!: ElementRef<HTMLFormElement>;
  private formTemplate = viewChild<ElementRef<HTMLFormElement>>('formTemplate');
  private contactMe: ContactMe | null = null;
  private supportTickets : ContactMe[] = [];
  @Output() supportTicketsChange = new EventEmitter<ContactMe[]>();
  onSubmit(name: string, email: string, message: string) {
    console.log('submit');
    console.log(name, email, message)
    // console.dir(this.formTemplate);
    this.formTemplate()?.nativeElement.reset();
    this.contactMe = { name, email, message, id:  Math.random() * 100, dateTime: new Date() };
    this.supportTickets.push(this.contactMe);
    this.supportTicketsChange.emit(new Array(...this.supportTickets));
  }
}
