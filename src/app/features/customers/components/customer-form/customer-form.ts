import { Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CustomerCaseFormValue } from '../../models/customers.model';

@Component({
  selector: 'app-customer-form',
  imports: [ReactiveFormsModule],
  templateUrl: './customer-form.html',
  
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

  readonly ui = {
    row: 'grid grid-cols-1 items-start gap-1.5 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-4',
    label: 'text-sm font-medium text-slate-600 sm:pt-[11px] sm:text-right',
    field: 'min-h-11 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/10 read-only:[&:is(input)]:bg-slate-100 read-only:[&:is(input)]:text-slate-500',
    error: 'mt-1 block text-xs text-red-600',
  };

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

