export type CleanerStatus = 'available' | 'busy' | 'sick';

export type ShiftStatus =
  | 'scheduled'
  | 'in_progress'
  | 'needs_reassignment'
  | 'completed'
  | 'escalated';

export interface Cleaner {
  id: string;
  name: string;
  area: string;
  status: CleanerStatus;
}

export interface Shift {
  id: string;
  customerName: string;
  area: string;
  startTime: string;
  endTime: string;
  cleanerId: string | null;
  status: ShiftStatus;
  notes?: string;
}

export interface AssignmentCheck {
  ok: boolean;
  reason?: string;
  conflictingShift?: Shift;
}