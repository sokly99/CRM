import { Injectable, signal } from '@angular/core';
import { Deal, DealItem, DealStage } from '../models/deal.model';

@Injectable({
  providedIn: 'root',
})
export class DealService {
  private mockDeals: Deal[] = [
    {
      id: 1,
      title: 'Website Development',
      customer: 'ABC Company',
      value: 3000,
      expectedClosingDate: '2026-12-25',
      assignedTo: 'Sokly',
      stage: 'Discovery'
    },
    {
      id: 2,
      title: 'Mobile Application',
      customer: 'Smart Solutions',
      value: 5000,
      expectedClosingDate: '2026-12-28',
      assignedTo: 'Dara',
      stage: 'Proposal'
    },
    {
      id: 3,
      title: 'CRM Development',
      customer: 'Tech Cambodia',
      value: 8000,
      expectedClosingDate: '2027-01-15',
      assignedTo: 'Sokly',
      stage: 'Negotiation'
    },
    {
      id: 4,
      title: 'E-commerce Website',
      customer: 'Fashion Store',
      value: 2500,
      expectedClosingDate: '2026-12-20',
      assignedTo: 'Vanna',
      stage: 'Won'
    },
    {
      id: 5,
      title: 'Inventory System',
      customer: 'Global Trading',
      value: 4000,
      expectedClosingDate: '2026-12-18',
      assignedTo: 'Dara',
      stage: 'Lost',
      lostReason: 'Budget constraints'
    }
  ];

  deals = signal<Deal[]>(this.mockDeals);
  items = signal<DealItem[]>([]);
  private nextId = 1;

  addDeal(deal: Deal) {
    this.deals.update(current => [...current, deal]);
  }
  add(dealId: number, type: DealItem['type'], text: string) {
    const item = { id: this.nextId++, dealId, type, text, done: false };
    this.items.update(list => [item, ...list]);
  }

  toggle(id: number) {
    this.items.update(list =>
      list.map(i => i.id === id ? { ...i, done: !i.done } : i)
    );
  }

  updateDeal(updatedDeal: Deal) {
    this.deals.update(current =>
      current.map(deal =>
        deal.id === updatedDeal.id ? updatedDeal : deal
      )
    );
  }

  updateStage(id: number, stage: DealStage) {
    this.deals.update(current =>
      current.map(deal =>
        deal.id === id ? { ...deal, stage } : deal
      )
    );
  }

  getDealById(id: number) {
    return this.deals().find(deal => deal.id === id);
  }
}
