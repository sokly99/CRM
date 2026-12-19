import { Injectable, signal } from '@angular/core';
import { Lead } from '../models/lead.model';

const base = {
  owner: 'Vany Thoun', recordedBy: 'Vany Thoun', industry: 'Others', phone: '',
  source: 'Others', activities: 0, contacts: 0, tasks: 0,
};

@Injectable({ providedIn: 'root' })
export class LeadService {
  // update(id: number, data: any) {
  //   throw new Error('Method not implemented.');
  // }
  add(data: any) {
    throw new Error('Method not implemented.');
  }
  // Mock data. Replace with HttpClient when the API is ready.
  readonly leads = signal<Lead[]>([
    { ...base, id: 1, name: 'Baby Care Co., Ltd', type: 'Prospect', status: 'Pending',
      collectionDate: '2026-01-01', recordedAt: '2026-11-26T10:29:00' },
    { ...base, id: 2, name: 'Golden World Co., Ltd', type: 'Customer', status: 'Won',
      collectionDate: '2026-01-02', recordedAt: '2026-11-26T10:30:00' },
    { ...base, id: 3, name: 'Sunrise Trading Co., Ltd', type: 'Customer', status: 'Won',
      collectionDate: '2026-01-03', recordedAt: '2026-11-26T10:31:00' },
  ]);
  getById(id: number): Lead | undefined {
  return this.leads().find(l => l.id === id);
}

update(id: number, data: Partial<Lead>): void {
  this.leads.update(list =>
    list.map(l => (l.id === id ? { ...l, ...data, id } : l))
  );
}
  create(data: Omit<Lead, 'id'>): void {
    const newLead: Lead = {
      ...data,
      id: Math.max(0, ...this.leads().map(l => l.id)) + 1,
    };
    this.leads.update(list => [newLead, ...list]);
  }

  remove(id: number): void {
    this.leads.update(list => list.filter(l => l.id !== id));
  }
}
