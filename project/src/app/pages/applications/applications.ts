import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-applications',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule],
  templateUrl: './applications.html',
  styleUrls: ['./applications.css'],
})
export class ApplicationsComponent {
  searchTerm = '';
  selectedApplication: any = null;
  applicationForm: FormGroup;

  applications = [
    {
      id: 1,
      applicationName: 'Project Alpha',
      yearId: '2026',
      subGroup: 'AD',
      owner: 'Alice',
      lead: 'Bob',
    },
    {
      id: 2,
      applicationName: 'Delta Suite',
      yearId: '2025',
      subGroup: 'AMS',
      owner: 'Carlos',
      lead: 'Diana',
    },
    {
      id: 3,
      applicationName: 'Orion Portal',
      yearId: '2026',
      subGroup: 'AD',
      owner: 'Eve',
      lead: 'Frank',
    },
  ];

  constructor(private fb: FormBuilder) {
    this.applicationForm = this.fb.group({
      applicationName: ['', Validators.required],
      yearId: ['', Validators.required],
      subGroup: ['', Validators.required],
      owner: ['', Validators.required],
      lead: ['', Validators.required],
    });
  }

  get filteredApplications() {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) {
      return this.applications;
    }

    return this.applications.filter((application) => {
      return (
        application.applicationName.toLowerCase().includes(term) ||
        application.owner.toLowerCase().includes(term) ||
        application.lead.toLowerCase().includes(term) ||
        application.subGroup.toLowerCase().includes(term) ||
        application.yearId.toLowerCase().includes(term)
      );
    });
  }

  editApplication(application: any) {
    this.selectedApplication = { ...application };
    this.applicationForm.patchValue(this.selectedApplication);
  }

  saveApplication() {
    if (!this.applicationForm.valid || !this.selectedApplication) {
      this.applicationForm.markAllAsTouched();
      return;
    }

    const updated = { ...this.selectedApplication, ...this.applicationForm.value };
    this.applications = this.applications.map((item) => (item.id === updated.id ? updated : item));
    this.selectedApplication = null;
    this.applicationForm.reset();
  }

  cancelEdit() {
    this.selectedApplication = null;
    this.applicationForm.reset();
  }

  deleteApplication(application: any) {
    const confirmed = confirm(`Delete application ${application.applicationName}?`);
    if (!confirmed) {
      return;
    }

    this.applications = this.applications.filter((item) => item.id !== application.id);
    if (this.selectedApplication?.id === application.id) {
      this.cancelEdit();
    }
  }
}
