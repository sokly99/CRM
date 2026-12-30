export interface LeadSource {
  id: number;
  idFromTenant: number;
  name: string;
  status: 'Active' | 'Inactive';
  idFromCreatorUser: number | null;
  createdAt: string;
  idFromLastModifiedUser: number | null;
  updatedAt: string | null;
  isDeleted: boolean;
}

export interface GetLeadSourceInput {
  keyword?: string;
  status?: 'Active' | 'Inactive';
  skipCount?: number;
  maxResultCount?: number;
}

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
}
