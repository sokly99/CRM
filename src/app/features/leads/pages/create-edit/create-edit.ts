import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Lead } from '../../models/lead.model';
import { LeadForm } from '../../components/lead-form/lead-form';
import { LeadService } from '../../data-access/lead.service';
@Component({
  selector: 'app-create-edit',
  imports: [LeadForm],
  templateUrl: './create-edit.html',
  styleUrl: './create-edit.css',
})
export class CreateEdit implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private leadService = inject(LeadService);

  private leadId = this.route.snapshot.queryParamMap.get('id');

  lead = signal<Lead | null>(null);
  isEditMode = signal(this.leadId !== null);

  ngOnInit(): void {
    console.log('leadId from URL:', this.leadId);

    if (this.leadId) {
      // this.lead.set(this.leadService.getById(Number(this.leadId)) ?? null);
      const found = this.leadService.getById(Number(this.leadId));
      console.log('Lead found:', found);
      this.lead.set(found ?? null);
    }
  }

  onSave(formValue: Lead): void {
    if (this.isEditMode()) {
      this.leadService.update(Number(this.leadId), formValue);
    } else {
      this.leadService.create(formValue);
    }
    this.onClose();
  }

  onClose(): void {
    this.router.navigate(['/leads']);
  }
}
