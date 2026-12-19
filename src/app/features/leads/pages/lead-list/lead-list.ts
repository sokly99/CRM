import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LeadSummary, SummaryFilter } from '../../components/lead-summary/lead-summary';
import { LeadService } from '../../data-access/lead.service';
import { Lead, LeadStatus, LeadType } from '../../models/lead.model';
import { ThemeService } from '../../../../core/theme.service';
import { Router } from '@angular/router';
import { Plus, ChevronDown, LucideAngularModule , Settings, Eye, SquarePen, Trash2} from 'lucide-angular';
import { CreateEdit } from '../create-edit/create-edit';

type SearchField = 'name' | 'industry' | 'phone';

// Full class names, so Tailwind can find them.
const BADGE_COLOR: Record<LeadType | LeadStatus, string> = {
  Prospect: 'bg-blue-400',
  Customer: 'bg-cyan-500',
  Pending: 'bg-blue-400',
  Qualified: 'bg-amber-500',
  Won: 'bg-teal-400',
  Churned: 'bg-red-400',
};

@Component({
  selector: 'app-lead-list',
  imports: [DatePipe, FormsModule, LeadSummary, LucideAngularModule],
  templateUrl: './lead-list.html',
})
export class LeadList {
  readonly Plus = Plus;
  readonly ChevronDown = ChevronDown;
  readonly Settings = Settings;
  readonly Eye = Eye;
  readonly SquarePen = SquarePen;
  readonly Trash2 = Trash2;

  private router = inject(Router);
  readonly theme = inject(ThemeService);
  private readonly leadService = inject(LeadService);
  readonly leads = this.leadService.leads;
  readonly badgeColor = BADGE_COLOR;

  readonly showSummary = signal(true);
  readonly summaryFilter = signal<SummaryFilter | null>(null);
  readonly searchField = signal<SearchField>('name');
  readonly search = signal('');
  readonly assignee = signal('');
  readonly status = signal('');
  readonly selectedIds = signal<ReadonlySet<number>>(new Set());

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

  // Only rows that are both ticked and visible, so bulk delete never hits hidden rows.
  readonly selected = computed(() => this.filtered().filter(l => this.selectedIds().has(l.id)));
  readonly allSelected = computed(() =>
    this.filtered().length > 0 && this.selected().length === this.filtered().length
  );

  showLeadMenu = signal(false);
  showLeadDrawer = signal(false);
  showLeadSettingsPage = signal(false);
  activeMenuId: number | null = null;
  selectedLead = signal<Lead | null>(null);

  toggleActionMenu(id: number): void {
    this.activeMenuId = this.activeMenuId === id ? null : id;
  }
  // ===============================================================================
  createLead() {
    this.router.navigate(['/leads/new']);
  }
  onCreateLead(data: any): void {
    console.log('New Lead:', data);
  }
  openCreateLead(): void {
    // this.selectedLead.set(null);
    // this.showLeadDrawer.set(true);
    this.router.navigate(['/leads/create-lead-page'])
  }
  // ===============================================================================

  openLeadSettings(): void {
    this.selectedLead.set(null);
    this.router.navigate(['/leads/settings']);
  }

  toggle(id: number): void {
    this.selectedIds.update(ids => {
      const next = new Set(ids);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  toggleAll(): void {
    this.selectedIds.set(new Set(this.allSelected() ? [] : this.filtered().map(l => l.id)));
  }
  viewLead(lead: Lead): void {
    this.activeMenuId = null;
    this.router.navigate(['/leads', lead.id]);
    // Open lead details modal or navigate to details
  }
  // ===============================================================================
  editLead(lead: Lead): void {
    console.log('editLead called', lead.id);
    this.activeMenuId = null;

    this.router.navigate(['/leads/create-lead-page'], {
      queryParams: { id: lead.id }
    });
  }

  // Close
  closeLeadDrawer(): void {
    this.showLeadDrawer.set(false);
    this.selectedLead.set(null);
  }

  remove(lead: Lead): void {
    if (confirm(`Delete ${lead.name}?`)) this.leadService.remove(lead.id);
  }

  removeSelected(): void {
    const rows = this.selected();
    if (!confirm(`Delete ${rows.length} lead(s)?`)) return;
    rows.forEach(l => this.leadService.remove(l.id));
    this.selectedIds.set(new Set());
  }

  // Save
  saveLead(data: any): void {
    const lead = this.selectedLead();

    if (lead) {
      this.leadService.update(lead.id, data);
    } else {
      this.leadService.add(data);
    }

    this.closeLeadDrawer();
  }

  exportCsv(): void {
    const cell = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const rows = [
      ['Lead Name', 'Type', 'Status', 'Collection date', 'Industry', 'Phone', 'Source'],
      ...this.filtered().map(l =>
        [l.name, l.type, l.status, l.collectionDate, l.industry, l.phone, l.source]),
    ];
    const blob = new Blob(['﻿' + rows.map(r => r.map(cell).join(',')).join('\r\n')],
      { type: 'text/csv;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'leads.csv';
    link.click();
    URL.revokeObjectURL(link.href);
  }

}
