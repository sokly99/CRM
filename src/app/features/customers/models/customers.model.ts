
export type CaseStatus =
  | 'New'
  | 'Investigating'
  | 'Solution_Provided'
  | 'Pending_Reply'
  | 'Reopened'
  | 'Closed'
  | 'Cancelled';

export type CasePriority =
  | 'Low'
  | 'Normal'
  | 'High'
  | 'Urgent';

export interface Customer {
  id: string;
  caseNo: string;
  leadId: string;
  customerName: string;
  employeeId: string;
  employeeName: string;
  caseTypeId: number;
  contactPersonText: string;
  subject: string;
  description: string;
  priority: CasePriority;
  status: CaseStatus;
  dateReported: string | null;
  dueDate: string | null;
}
export interface CustomerCaseFormValue {
  customerId: string;
  owner: string;
  type: string;
  priority: string;
  status: string;
  contactPerson: string;
  subject: string;
  reportedDate: string;
  description: string;
}
