import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { catchError, forkJoin, map, of } from 'rxjs';
import { LeadService } from '../../data-access/lead.service';
import { AssignableStaff, Lead } from '../../models/lead.model';

type View = 'unassigned' | 'assigned';

@Component({
  selector: 'app-lead-assignment',
  imports: [FormsModule],
  templateUrl: './lead-assignment.html',
})
export class LeadAssignment {
  private readonly leadService = inject(LeadService);

  readonly leads = this.leadService.leads;
  readonly loading = this.leadService.loading;
  readonly error = this.leadService.error;

  readonly staff = signal<AssignableStaff[]>([]);
  readonly view = signal<View>('unassigned');
  readonly search = signal('');
  readonly selected = signal<ReadonlySet<number>>(new Set());
  readonly staffId = signal<number | null>(null);
  readonly saving = signal(false);
  readonly message = signal<string | null>(null);

  readonly unassigned = computed(() => this.leads().filter(l => !l.owner));
  readonly assigned = computed(() => this.leads().filter(l => !!l.owner));

  readonly visible = computed(() => {
    const term = this.search().trim().toLowerCase();
    const list = this.view() === 'unassigned' ? this.unassigned() : this.assigned();
    return list.filter(l => l.name.toLowerCase().includes(term));
  });

  // Number of loaded leads per staff member
  readonly workload = computed(() =>
    this.staff().map(s => ({
      ...s,
      count: this.leads().filter(l => l.owner === s.fullName).length,
    }))
  );

  readonly allSelected = computed(() =>
    this.visible().length > 0 && this.visible().every(l => this.selected().has(l.id))
  );

  constructor() {
    this.leadService.load();
    this.leadService.getAssignableStaff().subscribe({
      next: staff => this.staff.set(staff),
      error: () => this.message.set('Failed to load staff.'),
    });
  }

  setView(view: View): void {
    this.view.set(view);
    this.clearSelection();
  }

  setSearch(term: string): void {
    this.search.set(term);
    this.clearSelection(); // never assign rows that are hidden
  }

  clearSelection(): void {
    this.selected.set(new Set());
    this.message.set(null);
  }

  toggle(lead: Lead): void {
    const next = new Set(this.selected());
    if (!next.delete(lead.id)) next.add(lead.id);
    this.selected.set(next);
  }

  toggleAll(): void {
    this.selected.set(
      this.allSelected() ? new Set() : new Set(this.visible().map(l => l.id))
    );
  }

  assign(): void {
    const staffId = this.staffId();
    const ids = [...this.selected()];
    if (staffId === null || !ids.length || this.saving()) return;

    this.saving.set(true);
    this.message.set(null);

    // One request per lead; a failure does not stop the others
    const requests = ids.map(id =>
      this.leadService.assign(id, staffId).pipe(
        map(() => true),
        catchError(() => of(false)),
      )
    );

    forkJoin(requests).subscribe(results => {
      const failedIds = ids.filter((_, i) => !results[i]);
      this.saving.set(false);
      this.selected.set(new Set(failedIds));
      this.message.set(
        failedIds.length
          ? `${ids.length - failedIds.length} assigned, ${failedIds.length} failed.`
          : `${ids.length} lead(s) assigned.`
      );
      this.leadService.load();
    });
  }
}
