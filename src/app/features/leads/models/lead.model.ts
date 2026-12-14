export type LeadType = 'Prospect' | 'Customer';
export type LeadStatus = 'Pending' | 'Qualified' | 'Won' | 'Churned';

export interface Lead {
  id: number;
  name: string;
  type: LeadType;
  status: LeadStatus;

  // Lead information
  owner: string;
  recordedBy: string;
  recordedAt: string;
  collectionDate: string;

  // Contact information
  industry: string;
  source: string;
  // email: string;
  phone: string;
  // address: string;
  // note: string;

  // Summary information
  activities: number;
  contacts: number;
  tasks: number;
}
