import { Component, DestroyRef, ElementRef, EventEmitter, HostBinding, inject, Input, input, Output, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.component.html',
  styleUrl: './button.component.css',
  host: {
    class: 'btn',
    '(click)': 'onClick()'
  }
})
export class ButtonComponent {
  constructor() {
    console.log('ButtonComponent');
  }
  label = input<string>();
  @Input() type = 'button';
  @Output() click?: EventEmitter<void> = new EventEmitter<void>();
  private el = inject(ElementRef);
  private destroyRef = inject(DestroyRef);
  @HostBinding('attr.data-class') hostClass = 'faten';

  onClick() {
    if (this.click) {
      this.click.emit();
    }
  }

  ngOnInit() {
    console.log(this.destroyRef);
    console.log('ButtonComponent - on init');
  }
}
