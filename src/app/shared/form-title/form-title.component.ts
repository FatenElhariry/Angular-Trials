import { AfterContentInit, Component, ContentChild, contentChild, ElementRef, input, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-form-title',
  imports: [],
  templateUrl: './form-title.component.html',
  styleUrl: './form-title.component.css'
})
export class FormTitleComponent implements AfterContentInit{
 

  title = input<string>();
  @ContentChild('label') label!: ElementRef<HTMLLabelElement>;
  ngOnInit() {
    console.log('label with on init', this.label);
  }
  ngOnChanges(changes: SimpleChanges) {
    console.log('label with on changes', this.label);
  }
  
  ngAfterViewInit() {
    console.log('label with after view init', this.label);
    this.label.nativeElement.style.color = 'red';
    this.label.nativeElement.style.fontWeight = 'bold';
    this.label.nativeElement.style.display = 'inline';
  }
  
  
  ngAfterContentInit(): void {
    console.log('label with after content init', this.label);
    this.label.nativeElement.style.color = 'red';
    this.label.nativeElement.style.fontWeight = 'bold';
    this.label.nativeElement.style.display = 'None';
  }
}
