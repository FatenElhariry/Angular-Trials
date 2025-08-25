import { Component } from '@angular/core';
import { ContactMeComponent } from "../SupportModule/contact-me/contact-me.component";
import { HeaderComponent } from "../header/header.component";
import { ContactListComponent } from "../SupportModule/contact-list/contact-list.component";
import { ContactMe } from '../SupportModule/contactMe.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-test',
  imports: [ContactMeComponent, HeaderComponent, ContactListComponent, FormsModule],
  templateUrl: './test.component.html',
  styleUrl: './test.component.css',
  
})
export class TestComponent {
  public supportTickets: ContactMe[] = [];
  public name: string = '';
  onEnterName($event: any) {
    this.name = ($event.target as HTMLInputElement).value;
  }
  onSupportTicketsChange($event: ContactMe[]) {
    this.supportTickets = $event;
  }
  title = 'trial';
}
