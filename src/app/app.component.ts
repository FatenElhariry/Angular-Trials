import { Component, DestroyRef, inject, OnChanges, OnDestroy, OnInit, SimpleChanges, ViewEncapsulation } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { ContactMeComponent } from './SupportModule/contact-me/contact-me.component';
import { ContactMe } from './SupportModule/contactMe.model';
import { ContactListComponent } from './SupportModule/contact-list/contact-list.component';
import { interval } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  encapsulation: ViewEncapsulation.Emulated,
})
export class AppComponent implements OnInit, OnChanges {
  private destroyRef = inject(DestroyRef);
  ngOnInit(): void {
    console.log("this is the ngOnInit");
    const intervalObservable = interval(1000).subscribe(console.log);
    this.destroyRef.onDestroy(() => {
      intervalObservable.unsubscribe();
    });
  }
  ngOnChanges(changes: SimpleChanges): void {
    console.log("this is the ngOnChanges");
  }
}
