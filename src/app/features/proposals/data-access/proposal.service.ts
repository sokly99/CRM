import { Injectable, computed, signal } from '@angular/core';
import { Proposal, ProposalStatus } from '../models/proposal.model';

// Mock data. Replace with API calls later.
@Injectable({ providedIn: 'root' })
export class ProposalService {
  private items = signal<Proposal[]>([
    { id: 1, title: 'Mobile App Proposal', dealId: 2, amount: 5000,
      createdDate: '2026-12-01', validUntil: '2026-12-31', status: 'Sent',
      description: 'Flutter app for Android and iOS.' },
    { id: 2, title: 'CRM Development Proposal', dealId: 3, amount: 8000,
      createdDate: '2026-12-05', validUntil: '2027-01-05', status: 'Draft',
      description: 'Web CRM with sales follow-up.' },
    { id: 3, title: 'E-commerce Proposal', dealId: 4, amount: 2500,
      createdDate: '2026-11-20', validUntil: '2026-12-20', status: 'Accepted',
      description: 'Online store with payment.' },
    { id: 4, title: 'Website Proposal', dealId: 1, amount: 3000,
      createdDate: '2026-11-01', validUntil: '2026-12-01', status: 'Sent',
      description: 'Company website with admin panel.' },
  ]);

  // A sent proposal with no reply becomes Expired after its "valid until" date
  proposals = computed(() => {
    const today = new Date().toLocaleDateString('en-CA'); // yyyy-MM-dd

    return this.items().map((p): Proposal =>
      p.status === 'Sent' && p.validUntil < today
        ? { ...p, status: 'Expired' }
        : p
    );
  });

  add(data: Omit<Proposal, 'id'>) {
    const id = Math.max(0, ...this.items().map(p => p.id)) + 1;
    this.items.update(list => [...list, { id, ...data }]);
  }

  updateStatus(id: number, status: ProposalStatus) {
    this.items.update(list =>
      list.map(p => p.id === id ? { ...p, status } : p)
    );
  }
}
