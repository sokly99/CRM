import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ban, ChevronDown, Eye, LucideAngularModule, Settings, SquarePen, Trash2, X } from 'lucide-angular';

interface Industry {
  id: number;
  name: string;
  description: string;
  status: 'Active' | 'Inactive';
}

type SearchField = 'name' | 'description';

const STATUS_BADGE: Record<Industry['status'], string> = {
  Active: 'bg-teal-500 text-white',
  Inactive: 'bg-slate-400 text-white',
};

@Component({
  selector: 'app-lead-industries',
  imports: [FormsModule, LucideAngularModule],
  templateUrl: './lead-industries.html',
})
export class LeadIndustries {
  readonly Settings = Settings;
  readonly ChevronDown = ChevronDown;
  readonly Eye = Eye;
  readonly SquarePen = SquarePen;
  readonly Ban = Ban;
  readonly Trash2 = Trash2;
  readonly X = X;

  readonly statusBadge = STATUS_BADGE;

  readonly industries = signal<Industry[]>([
    { id: 1, name: 'Information Technology', description: 'Software, IT services and technology', status: 'Active' },
    { id: 2, name: 'Healthcare', description: 'Hospitals and medical services', status: 'Active' },
    { id: 3, name: 'Education', description: 'Schools and educational institutions', status: 'Active' },
    { id: 4, name: 'Finance', description: 'Banking and financial services', status: 'Inactive' },
  ]);

  // ===================== Filters =====================
  readonly searchField = signal<SearchField>('name');
  readonly search = signal('');
  readonly status = signal('');

  readonly filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.industries().filter(i =>
      (!term || i[this.searchField()].toLowerCase().includes(term)) &&
      (!this.status() || i.status === this.status())
    );
  });

  // ===================== Menu & actions =====================
  activeMenuId: number | null = null;
  readonly selectedIndustry = signal<Industry | null>(null);

  toggleActionMenu(id: number): void {
    this.activeMenuId = this.activeMenuId === id ? null : id;
  }

  viewIndustry(industry: Industry): void {
    this.activeMenuId = null;
    this.selectedIndustry.set(industry);
  }

  closeIndustryModal(): void {
    this.selectedIndustry.set(null);
  }

  editIndustry(industry: Industry): void {
    this.activeMenuId = null;
    console.log('Edit industry:', industry);
  }

  toggleIndustryStatus(industry: Industry): void {
    this.activeMenuId = null;
    this.industries.update(items =>
      items.map(i =>
        i.id === industry.id
          ? { ...i, status: i.status === 'Active' ? 'Inactive' : 'Active' }
          : i
      )
    );
  }

  deleteIndustry(id: number): void {
    this.activeMenuId = null;
    this.industries.update(items => items.filter(i => i.id !== id));
  }
}