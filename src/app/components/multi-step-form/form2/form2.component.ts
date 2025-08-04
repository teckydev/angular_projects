import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-form2',
  templateUrl: './form2.component.html',
  styleUrls: ['./form2.component.scss']
})
export class Form2Component implements OnInit {
 @Input() formData: any | null = null;
  @Output() onNext = new EventEmitter<any>();
  @Output() onBack = new EventEmitter<void>(); // Emits a void event for navigation

  step2Form!: FormGroup;

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.step2Form = this.fb.group({
      address: [this.formData?.address || '', Validators.required],
      city: [this.formData?.city || '', Validators.required]
    });
  }
}
