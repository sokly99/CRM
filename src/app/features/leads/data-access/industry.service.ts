import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { GetIndustryListInput, Industry } from '../models/industry.model';
import { PagedResult } from '../models/lead.model';


@Injectable({
  providedIn: 'root'
})
export class IndustryService {

  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/industries`;

  getList(input: GetIndustryListInput) {
    let params = new HttpParams()
      .set('page', input.page)
      .set('pageSize', input.pageSize);

    if (input.keyword) params = params.set('keyword', input.keyword);
    if (input.status) params = params.set('status', input.status);

    return this.http.get<PagedResult<Industry>>(this.url, { params });
  }
  create(input: { name: string }) {
    return this.http.post(this.url, input);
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
