import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Plus, ChevronDown, LucideAngularModule, Settings, Eye, SquarePen, Trash2 } from 'lucide-angular';
import { LeadSummary, SummaryFilter } from '../../components/lead-summary/lead-summary';
import { LeadService } from '../../data-access/lead.service';
import { Lead, LeadStatus, LeadType } from '../../models/lead.model';

type SearchField = 'name' | 'industry' | 'phone';

// Badge colors for lead type and status
const STATUS_BADGE: Record<LeadType | LeadStatus, string> = {
  Prospect: 'bg-indigo-500 text-white',
  Customer: 'bg-cyan-500 text-white',
  Pending: 'bg-blue-500 text-white',
  Qualified: 'bg-amber-500 text-white',
  Won: 'bg-teal-500 text-white',
  Churned: 'bg-red-500 text-white',
};

@Component({
  selector: 'app-lead-list',
  imports: [DatePipe, FormsModule, LeadSummary, LucideAngularModule],
  templateUrl: './lead-list.html',
})
export class LeadList {
remove(_t112: Lead) {
throw new Error('Method not implemented.');
}
  // Icons used in the HTML
  readonly Plus = Plus;
  readonly ChevronDown = ChevronDown;
  readonly Settings = Settings;
  readonly Eye = Eye;
  readonly SquarePen = SquarePen;
  readonly Trash2 = Trash2;

  private router = inject(Router);
  private readonly leadService = inject(LeadService);

  readonly leads = this.leadService.leads;
  readonly statusBadge = STATUS_BADGE;

  readonly loading = this.leadService.loading;   // NEW
  readonly error = this.leadService.error;   

  // ===== Step 3: call the API when the page opens =====
  constructor() {
    this.leadService.load();
  }

  reload(): void {                             
  this.leadService.load();
}

  // ===================== Filters =====================
  readonly showSummary = signal(true);
  readonly summaryFilter = signal<SummaryFilter | null>(null);
  readonly searchField = signal<SearchField>('name');
  readonly search = signal('');
  readonly assignee = signal('');
  readonly status = signal('');

  readonly assignees = computed(() => [...new Set(this.leads().map(l => l.owner))]);

  readonly filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    const card = this.summaryFilter();
    return this.leads().filter(l =>
      (!term || l[this.searchField()].toLowerCase().includes(term)) &&
      (!this.assignee() || l.owner === this.assignee()) &&
      (!this.status() || l.status === this.status()) &&
      (!card || (l.type === card.type && l.status === card.status))
    );
  });

  // ===================== Pagination =====================
  readonly pageSizeOptions = [10, 30, 50, 100];
  readonly pageSize = signal(30);
  private readonly rawPage = signal(1);

  readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.filtered().length / this.pageSize()))
  );

  readonly currentPage = computed(() => Math.min(this.rawPage(), this.totalPages()));

  readonly paged = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize();
    return this.filtered().slice(start, start + this.pageSize());
  });

  readonly pageStart = computed(() =>
    this.filtered().length ? (this.currentPage() - 1) * this.pageSize() + 1 : 0
  );
  readonly pageEnd = computed(() =>
    Math.min(this.currentPage() * this.pageSize(), this.filtered().length)
  );

  readonly pages = computed<(number | '…')[]>(() => {
    const total = this.totalPages();
    const current = this.currentPage();
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

    const result: (number | '…')[] = [1];
    const from = Math.max(2, current - 1);
    const to = Math.min(total - 1, current + 1);
    if (from > 2) result.push('…');
    for (let i = from; i <= to; i++) result.push(i);
    if (to < total - 1) result.push('…');
    result.push(total);
    return result;
  });

  goTo(p: number): void {
    this.rawPage.set(Math.min(Math.max(1, p), this.totalPages()));
  }

  resetPage(): void {
    this.rawPage.set(1);
  }

  setPageSize(size: number): void {
    this.pageSize.set(size);
    this.rawPage.set(1);
  }

  // ===================== Menus & navigation =====================
  readonly showLeadMenu = signal(false);
  activeMenuId: number | null = null;

  toggleActionMenu(id: number): void {
    this.activeMenuId = this.activeMenuId === id ? null : id;
  }

  openCreateLead(): void {
    this.router.navigate(['/leads/create-lead-page']);
  }

  openLeadSettings(): void {
    this.router.navigate(['/leads/settings']);
  }

  viewLead(lead: Lead): void {
    this.activeMenuId = null;
    this.router.navigate(['/leads', lead.id]);
  }

  editLead(lead: Lead): void {
    this.activeMenuId = null;
    this.router.navigate(['/leads/create-lead-page'], {
      queryParams: { id: lead.id },
    });
  }












  // ===================== Export =====================
  exportCsv(): void {
    const cell = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const rows = [
      ['Lead Name', 'Type', 'Status', 'Collection date', 'Industry', 'Phone', 'Source'],
      ...this.filtered().map(l =>
        [l.name, l.type, l.status, l.collectionDate, l.industry, l.phone, l.source]),
    ];
    const blob = new Blob(['\uFEFF' + rows.map(r => r.map(cell).join(',')).join('\r\n')],
      { type: 'text/csv;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'leads.csv';
    link.click();
    URL.revokeObjectURL(link.href);
  }
}