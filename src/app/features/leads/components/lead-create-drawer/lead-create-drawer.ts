import { Component, computed, effect, input, output } from '@angular/core';
import { LeadForm } from '../lead-form/lead-form';
import { Lead } from '../../models/lead.model';

@Component({
  selector: 'app-lead-create-drawer',
  standalone: true,
  imports: [LeadForm],
  templateUrl: './lead-create-drawer.html',
  styleUrl: './lead-create-drawer.css',
})

export class LeadCreateDrawer {

  lead = input<Lead | null>(null);

  save = output<Lead>();
  close = output<void>();

  isEditMode = computed(() => this.lead() !== null);

  constructor() {
    effect(() => {
      console.log('4. Drawer received lead:', this.lead());
      console.log('5. Drawer Edit Mode:', this.isEditMode());
    });
  }

  onSave(lead: Lead): void {
    this.save.emit(lead);
  }

  onClose(): void {
    this.close.emit();
  }
}
