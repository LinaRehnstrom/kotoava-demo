import type { AssignmentCheck, Cleaner, Shift } from '../types';

export function timeToMinutes(hhmm: string): number {
  const [hoursStr, minutesStr] = hhmm.split(':');
  const hours = Number(hoursStr);
  const minutes = Number(minutesStr);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return 0;
  }
  return hours * 60 + minutes;
}

export function hasTimeOverlap(shiftA: Shift, shiftB: Shift): boolean {
  const startA = timeToMinutes(shiftA.startTime);
  const endA = timeToMinutes(shiftA.endTime);
  const startB = timeToMinutes(shiftB.startTime);
  const endB = timeToMinutes(shiftB.endTime);

  return startA < endB && startB < endA;
}

export function canAssignCleaner(
  cleaner: Cleaner,
  targetShift: Shift,
  allShifts: Shift[]
): AssignmentCheck {
  if (cleaner.status === 'sick') {
    return {
      ok: false,
      reason: 'Siivooja on merkitty sairaaksi',
    };
  }

  const conflictingShift = allShifts.find(
    (other) =>
      other.id !== targetShift.id &&
      other.cleanerId === cleaner.id &&
      other.status !== 'completed' &&
      hasTimeOverlap(targetShift, other)
  );

  if (conflictingShift) {
    return {
      ok: false,
      reason: `Päällekkäinen vuoro (${conflictingShift.startTime}–${conflictingShift.endTime}: ${conflictingShift.customerName})`,
      conflictingShift,
    };
  }

  return { ok: true };
}

export function markCleanerSickInState(
  cleanerId: string,
  cleaners: Cleaner[],
  shifts: Shift[]
): { cleaners: Cleaner[]; shifts: Shift[] } {
  const updatedCleaners = cleaners.map((cleaner) =>
    cleaner.id === cleanerId ? { ...cleaner, status: 'sick' as const } : cleaner
  );

  const updatedShifts = shifts.map((shift) => {
    const isAffected =
      shift.cleanerId === cleanerId &&
      shift.status !== 'completed' &&
      shift.status !== 'escalated';

    if (!isAffected) {
      return shift;
    }

    return {
      ...shift,
      cleanerId: null,
      status: 'needs_reassignment' as const,
    };
  });

  return { cleaners: updatedCleaners, shifts: updatedShifts };
}

export function syncCleanerStatuses(cleaners: Cleaner[], shifts: Shift[]): Cleaner[] {
  return cleaners.map((cleaner) => {
    if (cleaner.status === 'sick') {
      return cleaner;
    }

    const hasActiveOrScheduled = shifts.some(
      (shift) =>
        shift.cleanerId === cleaner.id &&
        (shift.status === 'scheduled' || shift.status === 'in_progress')
    );

    return {
      ...cleaner,
      status: hasActiveOrScheduled ? 'busy' : 'available',
    };
  });
}