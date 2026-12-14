import { Component, signal } from '@angular/core';
import { Ban, ChevronDown, Ellipsis, Eye, LucideAngularModule, Pencil, Settings, SquarePen, Trash2, X } from 'lucide-angular';

interface Industry {
  id: number;
  name: string;
  description: string;
  status: 'Active' | 'Inactive';
}

@Component({
  selector: 'app-lead-industries',
  imports: [LucideAngularModule],
  template: `
    <div>
      Industries content here
    </div>
  `,
  templateUrl: './lead-industries.html',
  styleUrl: './lead-industries.css',
})
export class LeadIndustries {
  readonly Settings = Settings;
  readonly ChevronDown = ChevronDown;
  readonly Eye = Eye;
  readonly SquarePen = SquarePen;
  readonly Ban = Ban;
  readonly Trash2 = Trash2;
  readonly X = X;

  searchTerm = signal('');
  activeMenuId: number | null = null;
  selectedIndustry = signal<Industry | null>(null);
  showViewModal = false;

  toggleActionMenu(id: number): void {
    this.activeMenuId = this.activeMenuId === id ? null : id;
  }
  toggleIndustryStatus(industry: Industry): void {
    industry.status = !industry.status ? 'Active' : 'Inactive';
  }
  viewIndustry(industry: Industry): void {
    this.activeMenuId = null;
    this.selectedIndustry.set(industry);
  }
  closeIndustryModal(): void {
    this.selectedIndustry.set(null);
  }
  industries = signal<Industry[]>([
    {
      id: 1,
      name: 'Information Technology',
      description: 'Software, IT services and technology',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Healthcare',
      description: 'Hospitals and medical services',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Education',
      description: 'Schools and educational institutions',
      status: 'Active'
    },
    {
      id: 4,
      name: 'Finance',
      description: 'Banking and financial services',
      status: 'Inactive'
    }
  ]);
  filteredIndustries() {
    const term = this.searchTerm().toLowerCase();
    return this.industries().filter(industry =>
      industry.name.toLowerCase().includes(term)
    );
  }
  editIndustry(industry: Industry): void {
    console.log('Edit industry:', industry);
  }

  deleteIndustry(id: number): void {
    this.industries.update(items =>
      items.filter(industry => industry.id !== id)
    );
  }
}
