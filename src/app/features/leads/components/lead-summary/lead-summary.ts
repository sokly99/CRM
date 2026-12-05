import { Component, computed, input, model } from '@angular/core';
import { Lead, LeadStatus, LeadType } from '../../models/lead.model';

export interface SummaryFilter { type: LeadType; status: LeadStatus; }

const CARDS: { label: string; filter: SummaryFilter | null }[] = [
  { label: 'Overall', filter: null },
  { label: 'Customer (Won)', filter: { type: 'Customer', status: 'Won' } },
  { label: 'Customer (Churned)', filter: { type: 'Customer', status: 'Churned' } },
  { label: 'Prospect (Pending)', filter: { type: 'Prospect', status: 'Pending' } },
  { label: 'Prospect (Qualified)', filter: { type: 'Prospect', status: 'Qualified' } },
];

@Component({
  selector: 'app-lead-summary',
  templateUrl: './lead-summary.html',
})
export class LeadSummary {
  readonly leads = input.required<Lead[]>();
  readonly selected = model<SummaryFilter | null>(null);

  readonly cards = computed(() =>
    CARDS.map(card => ({
      ...card,
      count: this.leads().filter(l =>
        !card.filter || (l.type === card.filter.type && l.status === card.filter.status)
      ).length,
    }))
  );

  isActive(filter: SummaryFilter | null): boolean {
    const s = this.selected();
    return s?.type === filter?.type && s?.status === filter?.status;
  }
}
