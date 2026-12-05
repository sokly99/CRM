export type LeadType = 'Prospect' | 'Customer';
export type LeadStatus = 'Pending' | 'Qualified' | 'Won' | 'Churned';

export interface Lead {
  id: number;
  name: string;
  type: LeadType;
  status: LeadStatus;
  owner: string;
  recordedBy: string;
  recordedAt: string;
  collectionDate: string;
  industry: string;
  phone: string;
  source: string;
  activities: number;
  contacts: number;
  tasks: number;
}
