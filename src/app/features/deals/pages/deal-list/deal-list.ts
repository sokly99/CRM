import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Deal, DealStage } from '../../models/deal.model';
import { DealService } from '../../data-access/deal.service';

@Component({
  selector: 'app-deal-list',
  standalone: true,
  imports: [FormsModule, RouterLink, DatePipe],
  templateUrl: './deal-list.html',
})
export class DealList {

  private dealService = inject(DealService);

  deals = this.dealService.deals;

  searchTerm = signal('');
  selectedStage = signal('All');
  showFilters = signal(false);
  sortBy = signal<'none' | 'value' | 'date'>('none');
  selectedIds = signal(new Set<number>());

  showCreateModal = signal(false);

  stages: DealStage[] = [
    'Discovery',
    'Proposal',
    'Negotiation',
    'Won',
    'Lost'
  ];

  newDeal: Omit<Deal, 'id'> = this.emptyDeal();

  filteredDeals = computed(() => {
    const search = this.searchTerm().toLowerCase();
    const stage = this.selectedStage();

    return this.deals().filter(deal => {
      const matchesSearch =
        deal.title.toLowerCase().includes(search) ||
        deal.customer.toLowerCase().includes(search);

      const matchesStage =
        stage === 'All' || deal.stage === stage;

      return matchesSearch && matchesStage;
    });
  });

  sortedDeals = computed(() => {
    const list = [...this.filteredDeals()];

    if (this.sortBy() === 'value') {
      list.sort((a, b) => b.value - a.value);
    }

    if (this.sortBy() === 'date') {
      list.sort((a, b) =>
        a.expectedClosingDate.localeCompare(b.expectedClosingDate)
      );
    }

    return list;
  });

  allSelected = computed(() => {
    const list = this.filteredDeals();
    return list.length > 0 && list.every(d => this.selectedIds().has(d.id));
  });

  totalDeals = computed(() => this.deals().length);

  pipelineValue = computed(() =>
    this.deals()
      .filter(d =>
        ['Discovery', 'Proposal', 'Negotiation'].includes(d.stage)
      )
      .reduce((sum, d) => sum + d.value, 0)
  );

  wonDeals = computed(() =>
    this.deals().filter(d => d.stage === 'Won').length
  );

  lostDeals = computed(() =>
    this.deals().filter(d => d.stage === 'Lost').length
  );

  toggle(id: number) {
    this.selectedIds.update(ids => {
      const next = new Set(ids);
      if (!next.delete(id)) {
        next.add(id);
      }
      return next;
    });
  }

  toggleAll() {
    this.selectedIds.set(
      this.allSelected()
        ? new Set<number>()
        : new Set(this.filteredDeals().map(d => d.id))
    );
  }

  initials(name: string) {
    return name.trim().split(/\s+/).slice(0, 2)
      .map(word => word[0]).join('').toUpperCase();
  }

  openCreateModal() {
    this.showCreateModal.set(true);
  }

  closeCreateModal() {
    this.showCreateModal.set(false);
    this.newDeal = this.emptyDeal();
  }

  createDeal() {
    if (
      !this.newDeal.title.trim() ||
      !this.newDeal.customer.trim() ||
      !this.newDeal.assignedTo.trim() ||
      !this.newDeal.expectedClosingDate ||
      this.newDeal.value <= 0
    ) {
      return;
    }

    const deal: Deal = {
      id: Math.max(0, ...this.deals().map(d => d.id)) + 1,
      ...this.newDeal
    };

    this.dealService.addDeal(deal);
    this.closeCreateModal();
  }

  changeStage(id: number, stage: DealStage) {
    this.dealService.updateStage(id, stage);
  }

  private emptyDeal(): Omit<Deal, 'id'> {
    return {
      title: '',
      customer: '',
      value: 0,
      expectedClosingDate: '',
      assignedTo: '',
      stage: 'Discovery'
    };
  }
}
