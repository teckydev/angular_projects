import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {
private formDataSubject = new BehaviorSubject({
    name: '',
    email: '',
    address: '',
    city: '',
    preferences: ''
  });

  // Expose the formData as an Observable for components to subscribe to.
  // Using asObservable() prevents external components from directly modifying the BehaviorSubject.
  formData$: Observable<any> = this.formDataSubject.asObservable();
  updateFormData(data: any) {
    const currentData = this.formDataSubject.getValue(); // Get the latest data
    this.formDataSubject.next({ ...currentData, ...data }); // Merge and emit new data
  }

  /**
   * @method getFormData
   * @returns The current complete FormData object.
   * @description Provides a snapshot of the current form data. Useful for final submission.
   */
  getFormData(): any {
    return this.formDataSubject.getValue();
  }

  /**
   * @method resetFormData
   * @description Resets the form data to its initial empty state.
   * Typically called after successful form submission.
   */
  resetFormData() {
    this.formDataSubject.next({
      name: '',
      email: '',
      address: '',
      city: '',
      preferences: ''
    });
  }
  constructor() { }
}
