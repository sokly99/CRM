import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  ChevronDown, CirclePlus, Eye, LucideAngularModule, Plus,
  RefreshCw, Settings, SquarePen, Trash2, User,
} from 'lucide-angular';
import { finalize } from 'rxjs';
import { ChangeStatusModal, ChangeStatusResult } from '../../components/change-status-modal/change-status-modal';
import { DeleteLeadModal } from '../../components/delete-lead-modal/delete-lead-modal';
import { LeadSummary, SummaryFilter } from '../../components/lead-summary/lead-summary';
import { LeadService } from '../../data-access/lead.service';
import { AssignableStaff, Lead, LeadStatus, LeadType } from '../../models/lead.model';
import { AuthService } from '../../../../core/auth/auth.service';

type SearchField = 'name' | 'industry' | 'phone';

// Badge colors for lead type and status
const STATUS_BADGE: Record<LeadType | LeadStatus, string> = {
  Prospect: 'bg-indigo-500 text-white',
  Customer: 'bg-cyan-500 text-white',
  Pending: 'bg-blue-500 text-white',
  Qualified: 'bg-amber-500 text-white',
  Won: 'bg-teal-500 text-white',
  Churned: 'bg-red-500 text-white',
  PotentialWin: 'bg-purple-500 text-white',
  Lost: 'bg-slate-500 text-white',
};

const ROLE_CLAIM = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role';

// Reads the role from the JWT, only to show or hide buttons
function hasRole(token: string | null | undefined, ...allowed: string[]): boolean {
  try {
    const part = token!.split('.')[1];
    const data = JSON.parse(atob(part.replace(/-/g, '+').replace(/_/g, '/')));
    console.log('Token data:', data); // remove after testing
    return [data.role ?? data[ROLE_CLAIM]].flat().some(r => allowed.includes(r));
  } catch {
    return false;
  }
}

@Component({
  selector: 'app-lead-list',
  imports: [ChangeStatusModal, DeleteLeadModal, DatePipe, FormsModule, LeadSummary, LucideAngularModule],
  templateUrl: './lead-list.html',
})
export class LeadList {
  private readonly router = inject(Router);
  private readonly leadService = inject(LeadService);

  // Icons used in the HTML
  readonly Plus = Plus;
  readonly ChevronDown = ChevronDown;
  readonly Settings = Settings;
  readonly Eye = Eye;
  readonly SquarePen = SquarePen;
  readonly Trash2 = Trash2;
  readonly RefreshCw = RefreshCw;
  readonly User = User;
  readonly CirclePlus = CirclePlus;

  // ===================== Data =====================
  readonly leads = this.leadService.leads;
  readonly loading = this.leadService.loading;
  readonly error = this.leadService.error;
  readonly statusBadge = STATUS_BADGE;

  constructor() {
    this.reload();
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

  readonly assignees = computed(() =>
    [...new Set(this.leads().map(l => l.owner).filter(Boolean))]
  );

  readonly filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    const field = this.searchField();
    const assignee = this.assignee();
    const status = this.status();
    const card = this.summaryFilter();

    return this.leads().filter(l =>
      (!term || l[field].toLowerCase().includes(term)) &&
      (!this.assignee() ||
        (this.assignee() === '__unassigned' ? !l.owner :
        this.assignee() === '__assigned' ? !!l.owner :
        l.owner === this.assignee())) &&
      (!status || l.status === status) &&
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

  goTo(page: number): void {
    this.rawPage.set(Math.min(Math.max(1, page), this.totalPages()));
  }

  resetPage(): void {
    this.rawPage.set(1);
  }

  setPageSize(size: number): void {
    this.pageSize.set(size);
    this.resetPage();
  }

  // ===================== Menus & navigation =====================
  readonly showLeadMenu = signal(false);
  activeMenuId: number | null = null;
  menuTop = 0;
  menuLeft = 0;

  // Position the action menu next to the clicked button
  placeMenu(event: MouseEvent): void {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    this.menuTop = Math.max(8, Math.min(rect.bottom + 6, window.innerHeight - 370));
    this.menuLeft = rect.right - 192; // 192px = w-48
  }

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
    this.router.navigate(['/leads/create-lead-page'], { queryParams: { id: lead.id } });
  }

  // ===================== Delete =====================
  // The modal is open while this holds a lead
  readonly deleteTarget = signal<Lead | null>(null);
  readonly deleting = signal(false);

  remove(lead: Lead): void {
    this.activeMenuId = null;
    this.deleteTarget.set(lead);
  }

  confirmDelete(): void {
    const lead = this.deleteTarget();
    if (!lead) return;

    this.deleting.set(true);
    this.leadService.delete(lead.id)
      .pipe(finalize(() => this.deleting.set(false)))
      .subscribe({
        next: () => this.deleteTarget.set(null),
        error: err => {
          console.error('Delete failed:', err);
          alert('Failed to delete lead.');
        },
      });
  }

  // ===================== Change status =====================
  // The modal is open while this holds a lead
  readonly statusLead = signal<Lead | null>(null);

  changeStatus(lead: Lead): void {
    this.activeMenuId = null;
    this.statusLead.set(lead);
  }

  onStatusSaved(result: ChangeStatusResult): void {
    this.leadService.changeStatus(result).subscribe({
      next: () => this.statusLead.set(null),
      error: err => {
        console.error('Change status failed:', err);
        alert('Failed to change status.');
      },
    });
  }

  // ===================== Assign =====================
  readonly canAssign = hasRole(inject(AuthService).token(), 'Admin', 'SalesManager');
  readonly assignTarget = signal<Lead | null>(null);
  readonly staff = signal<AssignableStaff[]>([]);
  readonly staffId = signal<number | null>(null);
  readonly staffSearch = signal('');
  readonly staffLoading = signal(false);
  readonly assigning = signal(false);
  readonly assignError = signal<string | null>(null);
  readonly unassignedCount = computed(() => this.leads().filter(l => !l.owner).length);
  readonly assignedCount = computed(() => this.leads().length - this.unassignedCount());

  readonly filteredStaff = computed(() => {
    const term = this.staffSearch().trim().toLowerCase();
    return this.staff().filter(s => s.fullName.toLowerCase().includes(term));
  });

  openAssignmentPage(): void {
    this.router.navigate(['/leads/assignment']);
  }

  assignLead(lead: Lead): void {
    this.activeMenuId = null;
    this.assignTarget.set(lead);
    this.staffId.set(null);
    this.staffSearch.set('');
    this.assignError.set(null);
    this.staffLoading.set(true);

    this.leadService.getAssignableStaff()
      .pipe(finalize(() => this.staffLoading.set(false)))
      .subscribe({
        next: staff => this.staff.set(staff),
        error: () => this.assignError.set('Failed to load staff.'),
      });
  }

  saveAssign(): void {
    const lead = this.assignTarget();
    const staffId = this.staffId();
    if (!lead || staffId === null || this.assigning()) return;

    this.assigning.set(true);
    this.assignError.set(null);

    this.leadService.assign(lead.id, staffId)
      .pipe(finalize(() => this.assigning.set(false)))
      .subscribe({
        next: () => {
          this.assignTarget.set(null);
          this.reload();
        },
        error: err => this.assignError.set(err.error?.message ?? 'Failed to assign lead.'),
      });
  }

  // ===================== Coming soon =====================
  // TODO: connect to the API
  addActivity(lead: Lead): void {
    this.activeMenuId = null;
    console.log('add activity', lead.id);
  }

  // TODO: connect to the API
  addContact(lead: Lead): void {
    this.activeMenuId = null;
    console.log('add contact', lead.id);
  }

  // TODO: connect to the API
  addTask(lead: Lead): void {
    this.activeMenuId = null;
    console.log('add task', lead.id);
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
