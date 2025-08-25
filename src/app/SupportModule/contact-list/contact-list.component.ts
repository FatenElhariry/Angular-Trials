import { AfterViewInit, Component, effect, Input, input, OnInit, signal, SimpleChanges, ViewEncapsulation } from '@angular/core';
import { ContactMe } from '../contactMe.model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-contact-list',
  imports: [DatePipe],
  templateUrl: './contact-list.component.html',
  styleUrl: './contact-list.component.css',
  encapsulation: ViewEncapsulation.Emulated
})
export class ContactListComponent implements OnInit, AfterViewInit {
  supportTickets = input.required<ContactMe[]>();
  supportTicketsCounts = signal<number>(0);
  constructor() {
    effect(() => {
      console.log('effect', this.supportTickets());
    });
  }
  ngAfterViewInit(): void {
    console.log('ngAfterViewInit');
  }
  ngOnInit(): void {
    console.log('ngOnInit');
  }


  ngOnChanges(changes: SimpleChanges): void {
    // if ((changes['supportTickets'] || []).length > 2) {
      // this.supportTickets = changes['supportTickets'].currentValue;
    // }
    if (this.supportTickets.length > 2) {
      console.log('new ticket added');
    }
    console.log(changes);
    if (!changes['supportTickets'].firstChange && changes['supportTickets'].currentValue.length > 2) {
      changes['supportTickets'].currentValue[0].name = 'test';
    //   this.supportTicketsCounts.update((value: number) => {
    //     value++;
    //     return value;
    //   });
    }
    console.log(changes);
    console.log("change happened", this.supportTickets, this.supportTickets.length);
  }
}
