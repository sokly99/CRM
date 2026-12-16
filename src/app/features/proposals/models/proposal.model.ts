export type ProposalStatus = 'Draft' | 'Sent' | 'Accepted' | 'Rejected' | 'Expired';

export interface Proposal {
  id: number;
  title: string;
  dealId: number;      // the deal this proposal belongs to
  amount: number;
  createdDate: string;
  validUntil: string;
  status: ProposalStatus;
  description: string;   // project description
}

export const STATUS_BADGE: Record<ProposalStatus, string> = {
  Draft: 'bg-slate-100 text-slate-700',
  Sent: 'bg-blue-100 text-blue-700',
  Accepted: 'bg-emerald-100 text-emerald-700',
  Rejected: 'bg-rose-100 text-rose-700',
  Expired: 'bg-amber-100 text-amber-700',
};
