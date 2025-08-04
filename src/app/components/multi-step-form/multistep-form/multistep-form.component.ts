import { Component, OnInit } from '@angular/core';
import { ServiceService } from '../service.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-multistep-form',
  templateUrl: './multistep-form.component.html',
  styleUrls: ['./multistep-form.component.scss']
})
export class MultistepFormComponent implements OnInit {
currentStep: number = 1; // Tracks the currently active step (1-indexed)
  formData$: Observable<any>; // Observable to hold the shared form data

  constructor(private formDataService: ServiceService) {
    // Inject the FormDataService.
    // Subscribe to its formData$ observable to keep the AppComponent updated.
    this.formData$ = this.formDataService.formData$;
  }

  ngOnInit(): void {
    // This hook is called once after the component is initialized.
    // You could load initial data here if needed, e.g., from local storage or an API.
  }

  /**
   * @method handleNext
   * @param data The partial form data from the current step.
   * @description Called when a child step component emits an 'onNext' event.
   * It updates the shared form data and advances to the next step.
   */
  handleNext(data: Partial<any>): void {
    this.formDataService.updateFormData(data); // Update the shared service data
    this.currentStep++; // Move to the next step
  }

  /**
   * @method handleBack
   * @description Called when a child step component emits an 'onBack' event.
   * It simply navigates to the previous step.
   */
  handleBack(): void {
    this.currentStep--; // Move to the previous step
  }

  /**
   * @method handleSubmit
   * @description Called when the 'SummaryComponent' emits an 'onSubmit' event.
   * This is where the final form data would typically be sent to a backend API.
   */
  handleSubmit(): void {
    const finalData = this.formDataService.getFormData(); // Get the complete form data
    console.log('Form Submitted!', finalData);
    // IMPORTANT: In a real enterprise application, replace `alert()` with a more
    // user-friendly notification (e.g., a modal, toast message, or dedicated success page).
    alert('Form Submitted Successfully! Check console for data.');
    this.formDataService.resetFormData(); // Clear the form data after submission
    this.currentStep = 1; // Reset to the first step for a new entry
  }

  /**
   * @method getStepName
   * @param step The step number.
   * @returns A user-friendly name for the given step number.
   * @description Helper function for the step indicator in the UI.
   */
  getStepName(step: number): string {
    switch (step) {
      case 1: return 'Personal';
      case 2: return 'Address';
      case 3: return 'Preferences';
      case 4: return 'Summary';
      default: return '';
    }
  }


}
