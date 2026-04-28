import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-application',
  imports: [ReactiveFormsModule],
  standalone: true,
  templateUrl: './application.html',
  styleUrls: ['./application.css'],
})
export class ApplicationComponent {
  applicationForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.applicationForm = this.fb.group({
      applicationName: ['', Validators.required],
      yearId: [''],
      subGroup: [''],
      owner: [''],
      lead: ['', Validators.required],
    });
  }

  submitApplication(): void {
    if (this.applicationForm.valid) {
      const formValue = this.applicationForm.value;
      console.log('Application created:', formValue);
      // handle submission logic here
    } else {
      this.applicationForm.markAllAsTouched();
    }
  }
}
