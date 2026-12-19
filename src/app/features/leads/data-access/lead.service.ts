import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { finalize, forkJoin, map, timeout, timer } from 'rxjs';
import { ApiLead, Lead, PagedResult } from '../models/lead.model';

const MIN_LOADING_MS = 400;     // spinner shows at least this long
const MAX_LOADING_MS = 15000;   // stop waiting after this long and show the error

@Injectable({ providedIn: 'root' })
export class LeadService {
  private http = inject(HttpClient);
  private url = 'http://localhost:5080/api/Lead';

  readonly leads = signal<Lead[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  // POST /api/Lead/list
  load(): void {
    const body = { keyword: null, skipCount: 0, maxResultCount: 100 };

    this.loading.set(true);
    this.error.set(null);

    forkJoin([
      this.http.post<PagedResult<ApiLead>>(`${this.url}/list`, body)
        .pipe(timeout(MAX_LOADING_MS)),
      timer(MIN_LOADING_MS),
    ])
      .pipe(
        map(([res]) => res),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: res => this.leads.set(res.items.map(this.toRow)),
        error: err => {
          console.error('list failed:', err);
          this.error.set('Failed to load leads.');
        },
      });
  }

  // API item -> row used by the table
  private toRow = (a: ApiLead): Lead => ({
    id: a.id,
    name: a.name,
    type: a.type,
    status: a.status,
    collectionDate: a.createdAt,
    industry: a.industry?.name ?? '',
    phone: a.phone ?? '',
    source: a.leadSource?.name ?? '',
    owner: '—',
    recordedBy: a.creatorUserFullName ?? '',
    recordedAt: a.createdAt,
    activities: 0,
    contacts: 0,
    tasks: 0,
  });
}