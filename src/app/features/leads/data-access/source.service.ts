import { HttpClient, HttpParams } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { environment } from "../../../../environments/environment";
import { GetLeadSourceInput, LeadSource, PagedResult } from "../models/source.model.ts";

@Injectable({ providedIn: 'root' })
export class LeadSourceService {

  private http = inject(HttpClient);

  private url = `${environment.apiUrl}/lead-sources`;

  getAll(input: GetLeadSourceInput = {}) {
    let params = new HttpParams()
      .set('skipCount', input.skipCount ?? 0)
      .set('maxResultCount', input.maxResultCount ?? 10);

    if (input.keyword?.trim()) {
      params = params.set('keyword', input.keyword.trim());
    }

    if (input.status !== undefined && input.status !== null) {
      params = params.set('status', input.status);
    }

    return this.http.get<PagedResult<LeadSource>>(this.url, { params });
  }
  create(input: { name: string}) {
    return this.http.post(this.url, input)
  }

  update(id: number, input: { name: string }) {
    return this.http.put(`${this.url}/${id}`, input);
  }

  enable(id: number) {
    return this.http.put<void>(`${this.url}/${id}/enable`, null);
  }

  disable(id: number) {
    return this.http.put<void>(`${this.url}/${id}/disable`, null);
  }

  delete(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }
}
