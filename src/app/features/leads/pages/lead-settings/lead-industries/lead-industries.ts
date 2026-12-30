import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ban, ChevronDown, CircleCheck, Eye, LucideAngularModule, Settings, SquarePen, Trash2, X } from 'lucide-angular';
import { IndustryService } from '../../../data-access/industry.service';
import { Industry } from '../../../models/industry.model';
import { DatePipe } from '@angular/common';
// adjust this path to where your model file is

const STATUS_BADGE: Record<Industry['status'], string> = {
  Active: 'bg-teal-500 text-white',
  Inactive: 'bg-slate-400 text-white',
};

@Component({
  selector: 'app-lead-industries',
  imports: [FormsModule, LucideAngularModule, DatePipe],
  templateUrl: './lead-industries.html',
})
export class LeadIndustries implements OnInit {
  readonly Settings = Settings;
  readonly ChevronDown = ChevronDown;
  readonly Eye = Eye;
  readonly SquarePen = SquarePen;
  readonly Ban = Ban;
  readonly Trash2 = Trash2;
  readonly X = X;
  readonly CircleCheck = CircleCheck;

  private readonly industryService = inject(IndustryService);

  readonly industries = signal<Industry[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly statusBadge = STATUS_BADGE;

  // ===================== Filters =====================
  readonly search = signal('');
  readonly status = signal('');

  // open create instrutry
  readonly showCreate = signal(false);
  readonly newName = signal('');
  readonly saving = signal(false);
  readonly saveError = signal<string | null>(null);

  readonly editing = signal<Industry | null>(null);


  readonly filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    const status = this.status();

    return this.industries().filter(i =>
      i.name.toLowerCase().includes(term) &&
      (!status || i.status === status)
    );
  });

  // ===================== Menu & actions =====================
  activeMenuId: number | null = null;
  readonly selectedIndustry = signal<Industry | null>(null);

  ngOnInit(): void {
    this.loadIndustries();
  }

  loadIndustries(): void {
    this.loading.set(true);
    this.error.set(null);

    this.industryService.getList({ page: 1, pageSize: 10 }).subscribe({
      next: response => {
        this.industries.set(response.items);
        this.loading.set(false);
      },
      error: err => {
        console.error('Failed to load industries:', err);
        this.error.set('Failed to load industries.');
        this.loading.set(false);
      },
    });
  }

  toggleActionMenu(id: number): void {
    this.activeMenuId = this.activeMenuId === id ? null : id;
  }

  // Screen only for now: not saved to the backend
  toggleIndustryStatus(industry: Industry): void {
    this.activeMenuId = null;

    const request = industry.status === 'Active'
      ? this.industryService.disable(industry.id)
      : this.industryService.enable(industry.id);

    request.subscribe({
      next: () => this.loadIndustries(),
      error: err => {
        console.error(err);
        alert('Failed to change status.');
      },
    });
  }

  viewIndustry(industry: Industry): void {
    this.activeMenuId = null;
    this.selectedIndustry.set(industry);
  }
  openCreateModal(): void {
    this.editing.set(null);
    this.newName.set('');
    this.saveError.set(null);
    this.showCreate.set(true);
  }

  closeIndustryModal(): void {
    this.selectedIndustry.set(null);
  }

  editIndustry(industry: Industry): void {
    this.activeMenuId = null;
    // console.log('Edit industry:', industry);
    this.editing.set(industry);
    this.newName.set(industry.name);
    this.saveError.set(null);
    this.showCreate.set(true);
  }

  saveIndustry(): void {
    const name = this.newName().trim();
    if (!name || this.saving()) return;

    this.saving.set(true);
    this.saveError.set(null);

    const current = this.editing();
    const req = current
        ? this.industryService.update(current.id, { name })
        : this.industryService.create({ name })

    req.subscribe({
      next: () => {
        this.saving.set(false);
        this.showCreate.set(false);
        this.loadIndustries();
      },
      error: err => {
        console.error(err);
        this.saving.set(false);
        this.saveError.set('Failed to create industry.');
      }
    })
  }

  // Screen only for now: not saved to the backend
  deleteIndustry(id: number): void {
    this.activeMenuId = null;
    if (!confirm('Delete this industry?')) return;
    this.industryService.delete(id).subscribe({
      next: () => this.loadIndustries(),
      error: err => {
        console.error(err);
        alert('Failed to delete industry.');
      }
    })
    this.industries.update(items => items.filter(i => i.id !== id));
  }
}
