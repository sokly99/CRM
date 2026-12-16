import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DealService } from '../../../deals/data-access/deal.service';
import { ProposalService } from '../../data-access/proposal.service';
import { ProposalStatus, STATUS_BADGE } from '../../models/proposal.model';

@Component({
  selector: 'app-proposal-list',
  imports: [CurrencyPipe, DatePipe, FormsModule, RouterLink],
  templateUrl: './proposal-list.html',
  styleUrl: './proposal-list.css',
})
export class ProposalList {
  private proposalService = inject(ProposalService);
  private dealService = inject(DealService);

  readonly deals = this.dealService.deals;
  readonly badge = STATUS_BADGE;
  readonly statuses: ProposalStatus[] = ['Draft', 'Sent', 'Accepted', 'Rejected', 'Expired'];

  search = signal('');
  status = signal('');
  showForm = signal(false);
  form = this.emptyForm();

  // Each proposal with its customer name taken from the deal
  rows = computed(() => {
    const term = this.search().trim().toLowerCase();

    return this.proposalService.proposals()
      .map(p => ({
        ...p,
        customer: this.deals().find(d => d.id === p.dealId)?.customer ?? '—',
      }))
      .filter(p =>
        (!this.status() || p.status === this.status()) &&
        (p.title.toLowerCase().includes(term) ||
         p.customer.toLowerCase().includes(term))
      );
  });

  // Fill the amount from the chosen deal
  chooseDeal(id: number) {
    this.form.dealId = id;
    this.form.amount = this.deals().find(d => d.id === id)?.value ?? 0;
  }

  create() {
    const f = this.form;
    if (!f.title.trim() || !f.dealId || !(f.amount > 0) || !f.validUntil) return;

    this.proposalService.add({
      ...f,
      createdDate: new Date().toLocaleDateString('en-CA'), // yyyy-MM-dd
      status: 'Draft',
    });
    this.close();
  }

  close() {
    this.showForm.set(false);
    this.form = this.emptyForm();
  }

  private emptyForm() {
    return { title: '', dealId: 0, amount: 0, validUntil: '', description: '' };
  }
}
