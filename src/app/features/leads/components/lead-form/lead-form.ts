import { Component, computed, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Lead } from '../../models/lead.model';

@Component({
  selector: 'app-lead-form',
  imports: [ReactiveFormsModule],
  templateUrl: './lead-form.html',
  styleUrl: './lead-form.css',
})

export class LeadForm {

  private fb = inject(FormBuilder);

  lead = input<Lead | null>(null);

  save = output<Lead>();
  close = output<void>();

  isEditMode = computed(() => this.lead() !== null);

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

  constructor() {
    effect(() => {
      const selectedLead = this.lead();

      if (selectedLead) {
        this.leadForm.patchValue(selectedLead);
      } else {
        this.leadForm.reset({
          name: '',
          type: 'Prospect',
          status: 'Pending',
          industry: 'Others',
          source: 'Others',
          email: '',
          phone: '',
          address: '',
          owner: '',
          note: ''
        });
      }
    });
  }

  onSubmit(): void {
    if (this.leadForm.invalid) {
      this.leadForm.markAllAsTouched();
      return;
    }

    const data = {
      ...this.lead(),
      ...this.leadForm.getRawValue()
    } as Lead;

    this.save.emit(data);
  }
}

