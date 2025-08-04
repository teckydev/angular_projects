import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-form1',
  templateUrl: './form1.component.html',
  styleUrls: ['./form1.component.scss']
})
export class Form1Component implements OnInit {
// @Input() receives data from the parent component (AppComponent).
  // 'formData' is used to pre-fill the form if navigating back.
  @Input() formData: any | null = null;

  // @Output() emits events to the parent component.
  // 'onNext' emits the form's value when the "Next" button is clicked and the form is valid.
  @Output() onNext = new EventEmitter<Partial<FormData>>();

  step1Form!: FormGroup; // Declare the FormGroup for this step's form

  constructor(private fb: FormBuilder) { } // Inject FormBuilder for easily creating form controls

  /**
   * @method ngOnInit
   * @description Lifecycle hook called after component initialization.
   * This is where we define the reactive form structure and its initial values/validators.
   */
  ngOnInit(): void {
    // Initialize the form group with controls and their validators.
    // Validators.required: ensures the field is not empty.
    // Validators.email: ensures the input is a valid email format.
    this.step1Form = this.fb.group({
      // Use existing formData values if available, otherwise default to empty string.
      name: [this.formData?.name || '', Validators.required],
      email: [this.formData?.email || '', [Validators.required, Validators.email]]
    });
  }

}
