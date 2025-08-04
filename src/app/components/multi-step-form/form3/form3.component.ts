import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-form3',
  templateUrl: './form3.component.html',
  styleUrls: ['./form3.component.scss']
})
export class Form3Component implements OnInit {
 @Input() formData:any = null;
  @Output() onNext = new EventEmitter<any>();
  @Output() onBack = new EventEmitter<void>();

  step3Form!: FormGroup;

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.step3Form = this.fb.group({
      preferences: [this.formData?.preferences || '', Validators.required]
    });
  }

}
