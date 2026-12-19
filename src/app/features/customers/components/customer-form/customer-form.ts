import { Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CustomerCaseFormValue } from '../../models/customers.model';

@Component({
  selector: 'app-customer-form',
  imports: [ReactiveFormsModule],
  templateUrl: './customer-form.html',
  styleUrl: './customer-form.css',
})
export class CustomerForm {
  private fb = inject(FormBuilder);
  save = output<CustomerCaseFormValue>();
  cancel = output<void>();

  customers = [
  { id: '1', name: 'ABC Technology Co., Ltd.' },
  { id: '2', name: 'Smart Solutions' },
  { id: '3', name: 'Global Business Group' }
];

owners = [
  'Liv Chandy',
  'Sokly',
  'Dara'
];

caseTypes = [
  'Technical Issue',
  'General Inquiry',
  'Billing',
  'Feature Request',
  'Other'
];
priorities = ['Low', 'Normal', 'High', 'Urgent'];

  form = this.fb.group({
    customerId: ['', Validators.required],
    owner: ['Liv Chandy', Validators.required],
    type: ['', Validators.required],
    priority: ['Normal', Validators.required],
    status: ['Reported'],
    contactPerson: [''],
    subject: ['', Validators.required],
    reportedDate: [
      new Date().toISOString().slice(0, 10),
      Validators.required
    ],
    description: ['']
  });

  submitForm(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.save.emit(
      this.form.getRawValue() as CustomerCaseFormValue
    );
  }

  cancelForm(): void {
    this.cancel.emit();
  }
}

