export type LeadType = 'Prospect' | 'Customer';


export type LeadStatus =
  'Pending' | 'Qualified' | 'PotentialWin' | 'Won' | 'Lost' | 'Churned';
// Row shown in the list table
export interface Lead {
  id: number;
  name: string;
  type: LeadType;
  status: LeadStatus;
  collectionDate: string;
  industry: string;
  phone: string;
  source: string;
  owner: string;
  recordedBy: string;
  recordedAt: string;
  activities: number;
  contacts: number;
  tasks: number;
  email?: string | null;
  address?: string | null;
  note?: string | null;
  statusDate?: string | null;
}

// What the form edits and sends to the API
export interface LeadPayload {
  id?: number;
  name: string;
  industryId?: number | null;
  leadSourceId?: number | null;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  note?: string | null;
  assigneeId?: number | null;
}

// Shape returned by POST /api/Lead/list
export interface ApiLead {
  id: number;
  type: LeadType;
  status: LeadStatus;
  name: string;
  phone: string | null;
  email: string | null;
  address: string | null;
  note: string | null;
  assigneeId: number | null;
  assigneeFullName: string | null;
  industryId: number | null;
  industry: { id: number; name: string } | null;
  leadSourceId: number | null;
  leadSource: { id: number; name: string } | null;
  creatorUserFullName: string | null;
  createdAt: string;
  statusDate?: string | null;
}

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface AssignableStaff {
  id: number;
  fullName: string;
}
