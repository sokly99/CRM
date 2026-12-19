import { Component, effect, inject, input, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LeadPayload } from '../../models/lead.model';

export interface Option {
  id: number;
  name: string;
}

@Component({
  selector: 'app-lead-form',
  imports: [ReactiveFormsModule],
  templateUrl: './lead-form.html',
})
export class LeadForm {
  private fb = inject(FormBuilder);

  lead = input<LeadPayload | null>(null);
  industries = input<Option[]>([]);
  leadSources = input<Option[]>([]);
  assignees = input<Option[]>([]);

  save = output<LeadPayload>();
  close = output<void>();

  submitted = signal(false);

  readonly inputClass =
    'h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-slate-700 ' +
    'placeholder:text-slate-400 transition focus:border-blue-500 focus:outline-none ' +
    'focus:ring-2 focus:ring-blue-100';

  readonly textareaClass =
    'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-700 ' +
    'placeholder:text-slate-400 transition focus:border-blue-500 focus:outline-none ' +
    'focus:ring-2 focus:ring-blue-100';

  form = this.fb.group({
    name: this.fb.nonNullable.control('', [Validators.required, Validators.maxLength(100)]),
    industryId: this.fb.control<number | null>(null),
    leadSourceId: this.fb.control<number | null>(null),
    phone: this.fb.control<string | null>(null, Validators.maxLength(25)),
    email: this.fb.control<string | null>(null, [Validators.email, Validators.maxLength(64)]),
    address: this.fb.control<string | null>(null, Validators.maxLength(255)),
    note: this.fb.control<string | null>(null),
    assigneeId: this.fb.control<number | null>(null),
  });

  constructor() {
    effect(() => {
      const current = this.lead();
      if (current) {
        this.form.patchValue(current);
      }
    });
  }

  showError(name: 'name' | 'email'): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || this.submitted());
  }

  submit(): void {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();
    const payload: LeadPayload = {
      name: v.name.trim(),
      industryId: v.industryId,
      leadSourceId: v.leadSourceId,
      phone: v.phone?.trim() || null,
      email: v.email?.trim() || null,
      address: v.address?.trim() || null,
      note: v.note?.trim() || null,
      assigneeId: v.assigneeId,
    };

    const id = this.lead()?.id;
    this.save.emit(id !== undefined ? { ...payload, id } : payload);
  }
}