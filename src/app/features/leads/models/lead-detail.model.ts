export interface LookupItem {
  id: number;
  name: string;
}

export interface LeadDetailModel {
  id: number;
  idFromTenant: number;
  type: string;
  status: string;
  name: string;
  phone: string | null;
  email: string | null;
  address: string | null;
  note: string | null;
  assigneeId: number | null;
  industryId: number | null;
  industry: LookupItem | null;
  leadSourceId: number | null;
  leadSource: LookupItem | null;
  idFromCreatorUser: number;
  creatorUserFullName: string | null;
  createdAt: string;
  idFromLastModifiedUser: number | null;
  updatedAt: string | null;
  isDeleted: boolean;
  statusDate?: string | null;
}