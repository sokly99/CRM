import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CustomerService } from '../../data-access/customer.service';

type Option = { id: string; name: string };

@Component({
  selector: 'app-create-case-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './create-customercase-page.html',
})
export class CreateCasePage {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private customerService = inject(CustomerService);

  readonly saving = signal(false);
  readonly error = signal('');

  // Fill these from your data
  readonly customers = signal<Option[]>([]);
  readonly owners = signal<Option[]>([]);

  readonly form = this.fb.nonNullable.group({
    customerId: ['', Validators.required],
    ownerId: ['', Validators.required],
    type: ['', Validators.required],
    priority: ['Normal'],
    contactPerson: [''],
    subject: ['', Validators.required],
    dueDate: [''],
    description: [''],
  });

  invalid(field: 'customerId' | 'ownerId' | 'type' | 'subject'): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

   save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const dto = { ...this.form.getRawValue(), status: 'Reported' };

    // TODO: call the API here when it is ready
    console.log('New case:', dto);

    this.router.navigate(['/customers']);
  }
}