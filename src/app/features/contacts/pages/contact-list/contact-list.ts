import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ban, ChevronDown, Eye, LucideAngularModule, Settings, SquarePen, Trash2, X } from 'lucide-angular';
import { Contact, ContactStatus } from '../../models/contact.model';

type SearchField = 'name' | 'phone' | 'email' | 'leadName';

const STATUS_BADGE: Record<ContactStatus, string> = {
  Active: 'bg-teal-500 text-white',
  Inactive: 'bg-slate-400 text-white',
};

@Component({
  selector: 'app-contact-list',
  imports: [FormsModule, LucideAngularModule],
  templateUrl: './contact-list.html',
})
export class ContactList {
  readonly Settings = Settings;
  readonly ChevronDown = ChevronDown;
  readonly Eye = Eye;
  readonly SquarePen = SquarePen;
  readonly Ban = Ban;
  readonly Trash2 = Trash2;
  readonly X = X;

  readonly statusBadge = STATUS_BADGE;

  // Sample data. Replace with the API later.
  readonly contacts = signal<Contact[]>([
    { id: 1, name: 'Sok Dara', position: 'Manager', phone: '012 345 678', email: 'dara@example.com', leadName: 'ABC Co., Ltd.', status: 'Active' },
    { id: 2, name: 'Chan Sreyneang', position: 'Accountant', phone: '096 222 3344', email: 'sreyneang@example.com', leadName: 'ABC Co., Ltd.', status: 'Active' },
    { id: 3, name: 'Kim Vibol', position: 'IT Officer', phone: '077 888 999', email: 'vibol@example.com', leadName: 'XYZ Trading', status: 'Inactive' },
  ]);

  // ===================== Filters =====================
  readonly searchField = signal<SearchField>('name');
  readonly search = signal('');
  readonly status = signal('');

  readonly filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.contacts().filter(c =>
      (!term || c[this.searchField()].toLowerCase().includes(term)) &&
      (!this.status() || c.status === this.status())
    );
  });

  // ===================== Menu & actions =====================
  activeMenuId: number | null = null;
  menuTop = 0;
  menuLeft = 0;
  readonly selectedContact = signal<Contact | null>(null);

  toggleActionMenu(id: number, event?: MouseEvent): void {
    if (event) {
      const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
      this.menuTop = Math.max(8, Math.min(rect.bottom + 6, window.innerHeight - 190));
      this.menuLeft = rect.right - 192; // 192px = w-48
    }
    this.activeMenuId = this.activeMenuId === id ? null : id;
  }

  viewContact(contact: Contact): void {
    this.activeMenuId = null;
    this.selectedContact.set(contact);
  }

  closeContactModal(): void {
    this.selectedContact.set(null);
  }

  editContact(contact: Contact): void {
    this.activeMenuId = null;
    console.log('Edit contact:', contact);
  }

  toggleContactStatus(contact: Contact): void {
    this.activeMenuId = null;
    this.contacts.update(items =>
      items.map(c =>
        c.id === contact.id
          ? { ...c, status: c.status === 'Active' ? 'Inactive' : 'Active' }
          : c
      )
    );
  }

  deleteContact(contact: Contact): void {
    this.activeMenuId = null;
    if (!confirm(`Delete "${contact.name}"?`)) return;
    this.contacts.update(items => items.filter(c => c.id !== contact.id));
  }
}