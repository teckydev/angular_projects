import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-summary',
  templateUrl: './summary.component.html',
  styleUrls: ['./summary.component.scss']
})
export class SummaryComponent implements OnInit {
 @Input() formData:any  = null;
  @Output() onBack = new EventEmitter<void>();
  @Output() onSubmit = new EventEmitter<void>();
  constructor() { }

  ngOnInit(): void {
  }

}
