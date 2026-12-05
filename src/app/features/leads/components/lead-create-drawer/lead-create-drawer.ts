import { Component, inject, output } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-lead-create-drawer',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './lead-create-drawer.html',
  styleUrl: './lead-create-drawer.css',
})
export class LeadCreateDrawer {
  private fb = inject(FormBuilder);

  close = output<void>();
  create = output<any>();

  leadForm = this.fb.group({
    name: ['', Validators.required],
    type: ['Prospect', Validators.required],
    status: ['Pending', Validators.required],
    industry: ['Others'],
    source: ['Others'],
    email: ['', Validators.email],
    phone: [''],
    address: [''],
    owner: [''],
    note: ['']
  });

  onSubmit(): void {
    if (this.leadForm.invalid) {
      this.leadForm.markAllAsTouched();
      return;
    }

    this.create.emit(this.leadForm.getRawValue());
  }
}
