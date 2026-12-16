
export type DealStage =
  | 'Discovery'
  | 'Proposal'
  | 'Negotiation'
  | 'Won'
  | 'Lost';

export interface Deal {
  id: number;
  title: string;
  customer: string;
  value: number;
  expectedClosingDate: string;
  assignedTo: string;
  stage: DealStage;
  lostReason?: string;
}

export interface DealItem {
  id: number;
  dealId: number;
  type: 'note' | 'task';
  text: string;
  done: boolean;
}
