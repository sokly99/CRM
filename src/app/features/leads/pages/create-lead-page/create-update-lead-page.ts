import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { LeadService } from '../../data-access/lead.service';

type Option = { id: number; name: string };

@Component({
  selector: 'app-create-lead-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './create-update-lead-page.html',
})
export class CreateLeadPage {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private leadService = inject(LeadService);

  // ?id=5 means edit mode
  private id = Number(this.route.snapshot.queryParamMap.get('id'));
  readonly isEdit = this.id > 0;

  readonly ready = signal(!this.isEdit); // false until the lead is loaded
  readonly saving = signal(false);
  readonly error = signal('');

  readonly industries = signal<Option[]>([]);
  readonly leadSources = signal<Option[]>([]);
  readonly assignees = signal<Option[]>([]);

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(100)]],
    industryId: this.fb.control<number | null>(null),
    leadSourceId: this.fb.control<number | null>(null),
    phone: ['', Validators.maxLength(25)],
    email: ['', [Validators.email, Validators.maxLength(64)]],
    address: ['', Validators.maxLength(255)],
    note: [''],
    assigneeId: this.fb.control<number | null>(null),
  });

  constructor() {
    if (this.isEdit) this.loadLead();
  }

  private loadLead(): void {
    this.leadService.getDetail(this.id).subscribe({
      next: (lead: any) => {
        this.form.patchValue({
          name: lead.name,
          industryId: lead.industry?.id ?? null,
          leadSourceId: lead.leadSource?.id ?? null,
          phone: lead.phone ?? '',
          email: lead.email ?? '',
          address: lead.address ?? '',
          note: lead.note ?? '',
          assigneeId: lead.assigneeId ?? null,
        });

        // show the current choices in the dropdowns
        if (lead.industry) this.industries.set([lead.industry]);
        if (lead.leadSource) this.leadSources.set([lead.leadSource]);

        this.ready.set(true);
      },
      error: err => {
        console.error('load failed:', err);
        this.error.set('Failed to load lead.');
      },
    });
  }

  invalid(field: 'name' | 'email'): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();
    const dto = {
      ...v,
      name: v.name!.trim(),
      phone: v.phone || null,
      email: v.email || null,
      address: v.address || null,
      note: v.note || null,
    };

    this.saving.set(true);
    this.error.set('');

    const request = this.isEdit
      ? this.leadService.update(this.id, dto)
      : this.leadService.create(dto);

    request.subscribe({
      next: () => this.router.navigate(['/leads']),
      error: err => {
        console.error('save failed:', err);
        this.error.set('Failed to save lead.');
        this.saving.set(false);
      },
    });
  }
}