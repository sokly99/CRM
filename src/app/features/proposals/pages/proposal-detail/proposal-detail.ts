import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DealService } from '../../../deals/data-access/deal.service';
import { ProposalService } from '../../data-access/proposal.service';
import { ProposalStatus, STATUS_BADGE } from '../../models/proposal.model';

@Component({
  selector: 'app-proposal-detail',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './proposal-detail.html',
})
export class ProposalDetail {
  private proposalService = inject(ProposalService);
  private dealService = inject(DealService);
  private params = toSignal(inject(ActivatedRoute).paramMap);

  readonly badge = STATUS_BADGE;

  // The proposal matching the id in the URL
  proposal = computed(() => {
    const id = Number(this.params()?.get('id'));
    return this.proposalService.proposals().find(p => p.id === id);
  });

  // The deal this proposal belongs to
  deal = computed(() =>
    this.dealService.deals().find(d => d.id === this.proposal()?.dealId)
  );

  setStatus(status: ProposalStatus) {
    const p = this.proposal();
    if (p) this.proposalService.updateStatus(p.id, status);
  }
}
