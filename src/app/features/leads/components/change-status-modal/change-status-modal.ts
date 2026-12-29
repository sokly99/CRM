import { Component, OnInit, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Lead, LeadStatus, LeadType } from '../../models/lead.model';

export interface ChangeStatusResult {
  id: number;
  type: LeadType;
  status: LeadStatus;
  date: string; // yyyy-MM-dd
}

const STATUS_OPTIONS: Record<LeadType, LeadStatus[]> = {
  Prospect: ['Pending', 'Qualified', 'PotentialWin', 'Lost'],
  Customer: ['Won', 'Churned'],
};

@Component({
  selector: 'app-change-status-modal',
  imports: [FormsModule],
  templateUrl: './change-status-modal.html',
  host: { '(document:keydown.escape)': 'closed.emit()' },
})
export class ChangeStatusModal implements OnInit {
  readonly lead = input.required<Lead>();
  readonly saved = output<ChangeStatusResult>();
  readonly closed = output<void>();

  readonly types: LeadType[] = ['Prospect', 'Customer'];
  readonly type = signal<LeadType>('Prospect');
  readonly status = signal<LeadStatus>('Pending');
  readonly date = signal(today());

  ngOnInit(): void {
    this.type.set(this.lead().type);
    this.status.set(this.lead().status);
  }

  statuses(): LeadStatus[] {
    return STATUS_OPTIONS[this.type()];
  }

  setType(type: LeadType): void {
    this.type.set(type);
    this.status.set(STATUS_OPTIONS[type][0]);
  }

  done(): void {
    if (!this.date()) return;
    this.saved.emit({
      id: this.lead().id,
      type: this.type(),
      status: this.status(),
      date: this.date(),
    });
  }
}

// Local date (toISOString would give the UTC date)
function today(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}