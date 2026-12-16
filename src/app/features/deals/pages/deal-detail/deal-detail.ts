import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Deal, DealStage } from '../../models/deal.model';
import { DealService } from '../../data-access/deal.service';

@Component({
  selector: 'app-deal-detail',
  standalone: true,
  imports: [FormsModule, RouterLink, DatePipe],
  templateUrl: './deal-detail.html',
})
export class DealDetail {

  private dealService = inject(DealService);
  private route = inject(ActivatedRoute);

  private params = toSignal(this.route.paramMap);

  // Updates automatically when the URL or the deal changes
  deal = computed(() => {
    const id = Number(this.params()?.get('id'));
    return this.dealService.deals().find(d => d.id === id);
  });

  // The normal path of a deal; "Lost" is handled separately
  steps: DealStage[] = ['Discovery', 'Proposal', 'Negotiation', 'Won'];

  currentStep = computed(() => {
    const deal = this.deal();
    return deal ? this.steps.indexOf(deal.stage) : -1;
  });

  private notes = inject(DealService);

  // Win chance by stage. Change these to match your sales process.
  private chances: Record<DealStage, number> = {
    Discovery: 20, Proposal: 50, Negotiation: 75, Won: 100, Lost: 0,
  };
  chance = computed(() => {
    const deal = this.deal();
    return deal ? this.chances[deal.stage] : 0;
  });

  tabs = ['Details', 'Tasks', 'Notes'] as const;
  tab = signal<'Details' | 'Tasks' | 'Notes'>('Details');
  newText = signal('');

  items = computed(() => {
    const type = this.tab() === 'Tasks' ? 'task' : 'note';
    return this.notes.items().filter(
      i => i.dealId === this.deal()?.id && i.type === type
    );
  });

  addItem() {
    const deal = this.deal();
    const text = this.newText().trim();
    if (!deal || !text) return;

    this.notes.add(deal.id, this.tab() === 'Tasks' ? 'task' : 'note', text);
    this.newText.set('');
  }

  openTab(tab: 'Details' | 'Tasks' | 'Notes') {
    this.tab.set(tab);
    this.newText.set('');
  }

  toggleTask(id: number) {
    this.notes.toggle(id);
  }

  // A copy of the deal while editing, so Cancel changes nothing
  draft = signal<Deal | null>(null);

  startEdit() {
    const deal = this.deal();
    if (!deal) return;
    this.tab.set('Details');
    this.draft.set({ ...deal });
  }

  saveEdit() {
    const draft = this.draft();
    const deal = this.deal();
    if (!draft || !deal || !draft.title.trim() || !draft.customer.trim() ||
        !draft.assignedTo.trim() || !draft.expectedClosingDate || !(draft.value > 0)) {
      return;
    }
    // Keep the current stage in case it changed while the form was open
    this.dealService.updateDeal({
      ...draft, stage: deal.stage, lostReason: deal.lostReason,
    });
    this.draft.set(null);
  }

  showLostForm = signal(false);
  lostReason = signal('');

  setStage(stage: DealStage) {
    const deal = this.deal();
    if (!deal) return;

    this.dealService.updateDeal({ ...deal, stage, lostReason: undefined });
    this.cancelLost();
  }

  confirmLost() {
    const deal = this.deal();
    const reason = this.lostReason().trim();
    if (!deal || !reason) return;

    this.dealService.updateDeal({ ...deal, stage: 'Lost', lostReason: reason });
    this.cancelLost();
  }

  cancelLost() {
    this.showLostForm.set(false);
    this.lostReason.set('');
  }

  initials(name: string) {
    return name.trim().split(/\s+/).slice(0, 2)
      .map(word => word[0]).join('').toUpperCase();
  }
}
