export type ContactStatus = 'Active' | 'Inactive';

export interface Contact {
  id: number;
  name: string;
  position: string;
  phone: string;
  email: string;
  leadName: string;
  status: ContactStatus;
}