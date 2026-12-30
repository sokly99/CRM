import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { ApiLead, AssignableStaff, Lead, PagedResult } from '../models/lead.model';
import { LeadDetailModel } from '../models/lead-detail.model';
import { environment } from '../../../../environments/environment';
import { Observable, finalize, tap, timeout } from 'rxjs';
const TIMEOUT_MS = 15000; // wait 15 seconds, then show an error

@Injectable({ providedIn: 'root' })
export class LeadService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/Lead`;

  // Data for the page
  readonly leads = signal<Lead[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  // Get the list of leads
  load(): void {
    this.loading.set(true);   // show spinner
    this.error.set(null);     // clear old error

    const body = { keyword: null, skipCount: 0, maxResultCount: 100 };

    this.http
      .post<PagedResult<ApiLead>>(`${this.url}/list`, body)
      .pipe(
        timeout(TIMEOUT_MS),
        finalize(() => this.loading.set(false)), // hide spinner (success or error)
      )
      .subscribe({
        next: result => {
          const rows = result.items.map(item => this.toRow(item));
          this.leads.set(rows);
        },
        error: err => {
          console.error('list failed:', err);
          this.error.set('Failed to load leads.');
        },
      });
  }

  // POST /api/Lead/get/{id}
  getDetail(id: number): Observable<LeadDetailModel> {
    return this.http
      .post<LeadDetailModel>(`${this.url}/get/${id}`, null)
      .pipe(timeout(TIMEOUT_MS));
  }

  // POST /api/Lead/create  (check this URL in Swagger)
  create(dto: object): Observable<unknown> {
    return this.http
      .post(`${this.url}/create`, dto)
      .pipe(timeout(TIMEOUT_MS));
  }

  // POST /api/Lead/delete/{id}  (check this URL and method in Swagger)
 delete(id: number): Observable<unknown> {
  return this.http
    .post(`${this.url}/delete/${id}`, null)
    .pipe(
      timeout(TIMEOUT_MS),
      tap(() => this.leads.update(list => list.filter(l => l.id !== id))),
    );
}

  update(id: number, dto: object): Observable<unknown> {
  return this.http
    .post(`${this.url}/update/${id}`, dto)
    .pipe(timeout(TIMEOUT_MS));
}


changeStatus(r: { id: number; type: string; status: string; date: string }): Observable<unknown> {
  return this.http
    .post(`${this.url}/change-status/${r.id}`, {
      type: r.type,
      status: r.status,
      date: r.date,
    })
    .pipe(
      timeout(TIMEOUT_MS),
      tap(() => this.load()), // reload the table
    );
  }

  // inside LeadService
  getAssignableStaff() {
    return this.http.get<AssignableStaff[]>(`${this.url}/AssignableStaff`);
  }

  assign(leadId: number, assigneeId: number) {
    return this.http.put(`${this.url}/${leadId}/Assign`, { assigneeId  });
  }

  // Change API data into a table row
  private toRow(item: ApiLead): Lead {
    return {
      id: item.id,
      name: item.name,
      type: item.type,
      status: item.status,
      statusDate: item.statusDate,
      collectionDate: item.createdAt,
      industry: item.industry?.name ?? '',
      phone: item.phone ?? '',
      source: item.leadSource?.name ?? '',
      owner: item.assigneeId ? (item.assigneeFullName ?? `Staff #${item.assigneeId}`) : '',
      recordedBy: item.creatorUserFullName ?? '',
      recordedAt: item.createdAt,
      activities: 0,
      contacts: 0,
      tasks: 0,

    };
  }
}
