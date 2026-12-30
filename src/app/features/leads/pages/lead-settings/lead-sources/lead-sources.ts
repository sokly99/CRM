import { DatePipe } from '@angular/common';
import {
  Component,
  computed,
  inject,
  OnInit,
  signal
} from '@angular/core';

import { LeadSourceService } from '../../../data-access/source.service';
import { LeadSource } from '../../../models/source.model.ts';
import { Ellipsis, Eye, SquarePen, Ban, Trash2, LucideAngularModule, Search, ChevronDown, Settings } from 'lucide-angular';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lead-sources',
  imports: [DatePipe, LucideAngularModule, FormsModule],
  templateUrl: './lead-sources.html',
  styleUrl: './lead-sources.css',
})
export class LeadSources implements OnInit {

  readonly Ellipsis = Ellipsis;
  readonly Eye = Eye;
  readonly SquarePen = SquarePen;
  readonly Ban = Ban;
  readonly Trash2 = Trash2;
  readonly Search = Search;
  readonly Settings = Settings;
  readonly ChevronDown = ChevronDown;

  private leadSourceService = inject(LeadSourceService);

  readonly statusFilter = signal('');

  // Data from backend
  readonly leadSources = signal<LeadSource[]>([]);

  // Loading and error states
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  // Search
  readonly search = signal('');


  readonly showCreate = signal(false);
  readonly editing = signal<LeadSource | null>(null);
  readonly newName = signal('');
  readonly saving = signal(false);
  readonly saveError = signal<string | null>(null);

  // Statistics
  readonly totalSources = computed(() =>
    this.leadSources().length
  );

  readonly activeSources = computed(() =>
    this.leadSources().filter(
      source => source.status === 'Active'
    ).length
  );

  readonly inactiveSources = computed(() =>
    this.leadSources().filter(
      source => source.status === 'Inactive'
    ).length
  );

  // Filter sources by name and status
  readonly filteredSources = computed(() => {
    const keyword = this.search().trim().toLowerCase();
    const status = this.statusFilter();

    return this.leadSources().filter(source => {
      const matchesName = source.name.toLowerCase().includes(keyword);

      const matchesStatus =
        !status || source.status === status;

      return matchesName && matchesStatus;
    });
  });

  ngOnInit(): void {
    this.loadLeadSources();
  }

  activeMenuId: number | null = null;

  toggleActionMenu(id: number): void {
    this.activeMenuId = this.activeMenuId === id ? null : id;
  }

  viewLeadSource(source: LeadSource): void {
    this.activeMenuId = null;
    // TODO: Navigate to source details
  }

  openCreateModal(): void {
    this.editing.set(null);
    this.newName.set('');
    this.saveError.set(null);
    this.showCreate.set(true);
  }

  editLeadSource(source: LeadSource): void {
    this.activeMenuId = null;
    this.editing.set(source);
    this.newName.set(source.name);
    this.saveError.set(null);
    this.showCreate.set(true);
  }


  toggleLeadSourceStatus(source: LeadSource): void {
    this.activeMenuId = null;

    const request = source.status === 'Active'
      ? this.leadSourceService.disable(source.id)
      : this.leadSourceService.enable(source.id);

    request.subscribe({
      next: () => this.loadLeadSources(),
      error: err => {
        console.error(err);
        alert('Failed to change status.');
      },
    });
  }

  deleteLeadSource(id: number): void {
    this.activeMenuId = null;
    if (!confirm('Delete this lead source?')) return;

    this.leadSourceService.delete(id).subscribe({
      next: () => this.loadLeadSources(),
      error: err => {
        console.error(err);
        alert('Failed to delete lead source.');
      },
    });
  }

  // GET /api/lead-sources
  loadLeadSources(): void {
    this.loading.set(true);
    this.error.set(null);

    this.leadSourceService.getAll({
      skipCount: 0,
      maxResultCount: 10
    }).subscribe({
      next: (result) => {
        this.leadSources.set(result.items);
        this.loading.set(false);
      },

      error: (err) => {
        console.error('Failed to load lead sources:', err);

        this.error.set('Failed to load lead sources.');
        this.loading.set(false);
      }
    });
  }

  saveLeadSource(): void {
    const name = this.newName().trim();
    if (!name || this.saving()) return;

    this.saving.set(true);
    this.saveError.set(null);

    const current = this.editing();
    const request = current
      ? this.leadSourceService.update(current.id, { name })
      : this.leadSourceService.create({ name });

    request.subscribe({
      next: () => {
        this.saving.set(false);
        this.showCreate.set(false);
        this.loadLeadSources();
      },
      error: err => {
        console.error(err);
        this.saving.set(false);
        this.saveError.set('Failed to save lead source.');
      },
    });
  }

  // Search input
  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.search.set(input.value);
  }
}
