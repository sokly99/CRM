export type LookupStatus = 'Active' | 'Inactive'; // check these against your C# enum

// One object inside "items"
export interface Industry {
  id: number;
  idFromTenant: number;
  name: string;
  status: LookupStatus;
  idFromCreatorUser: number | null;
  createdAt: string;                 // JSON sends dates as strings
  idFromLastModifiedUser: number | null;
  updatedAt: string | null;
  isDeleted: boolean;
}

// Matches GetIndustryListInput
export interface GetIndustryListInput {
  keyword?: string;
  status?: LookupStatus;             // leave out = all
  page: number;
  pageSize: number;
}
