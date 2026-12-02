import { useState } from 'react';
import { AlertCircle, CheckCircle2, Clock, MapPin, PhoneCall } from 'lucide-react';
import type { Cleaner, Shift, ShiftStatus } from '../types';
import { canAssignCleaner } from '../utils/scheduleLogic';

interface ShiftBoardProps {
  shifts: Shift[];
  cleaners: Cleaner[];
  onAssignCleaner: (shiftId: string, cleanerId: string | null) => void;
  onEscalateShift: (shiftId: string) => void;
}

type FilterOption = 'all' | 'needs_reassignment' | 'active';

function ShiftStatusBadge({ status }: { status: ShiftStatus }) {
  switch (status) {
    case 'needs_reassignment':
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700">
          <AlertCircle className="h-3.5 w-3.5" />
          Vaatii uudelleenjaon
        </span>
      );
    case 'escalated':
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-medium text-purple-800">
          <PhoneCall className="h-3.5 w-3.5" />
          Asiakkaaseen otettu yhteys
        </span>
      );
    case 'in_progress':
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700">
          <Clock className="h-3.5 w-3.5" />
          Käynnissä
        </span>
      );
    case 'completed':
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Valmis
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
          Suunniteltu
        </span>
      );
  }
}

export function ShiftBoard({
  shifts,
  cleaners,
  onAssignCleaner,
  onEscalateShift,
}: ShiftBoardProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [conflictMessage, setConflictMessage] = useState<Record<string, string>>({});

  const sortedShifts = [...shifts]
    .sort((a, b) => a.startTime.localeCompare(b.startTime))
    .filter((shift) => {
      if (filter === 'needs_reassignment') {
        return shift.status === 'needs_reassignment' || shift.status === 'escalated';
      }
      if (filter === 'active') {
        return shift.status !== 'completed';
      }
      return true;
    });

  const handleSelectCleaner = (shift: Shift, nextCleanerId: string) => {
    if (nextCleanerId === '') {
      setConflictMessage((prev) => ({ ...prev, [shift.id]: '' }));
      onAssignCleaner(shift.id, null);
      return;
    }

    const cleaner = cleaners.find((c) => c.id === nextCleanerId);
    if (!cleaner) return;

    const check = canAssignCleaner(cleaner, shift, shifts);
    if (!check.ok) {
      setConflictMessage((prev) => ({
        ...prev,
        [shift.id]: `${cleaner.name}: ${check.reason ?? 'Ei voida määrätä'}`,
      }));
      return;
    }

    setConflictMessage((prev) => ({ ...prev, [shift.id]: '' }));
    onAssignCleaner(shift.id, cleaner.id);
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Päivän siivousvuorot</h2>
          <p className="text-xs text-slate-500">
            Valitse paikkaava siivooja — järjestelmä estää päällekkäiset vuorot ja sairauspoissaolot.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 text-xs">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`rounded-md px-2.5 py-1 font-medium transition ${
              filter === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Kaikki ({shifts.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('needs_reassignment')}
            className={`rounded-md px-2.5 py-1 font-medium transition ${
              filter === 'needs_reassignment'
                ? 'bg-white text-red-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Poikkeukset (
            {
              shifts.filter(
                (s) => s.status === 'needs_reassignment' || s.status === 'escalated'
              ).length
            }
            )
          </button>
          <button
            type="button"
            onClick={() => setFilter('active')}
            className={`rounded-md px-2.5 py-1 font-medium transition ${
              filter === 'active'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Avoimet ({shifts.filter((s) => s.status !== 'completed').length})
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {sortedShifts.map((shift) => {
          const assignedCleaner = cleaners.find((c) => c.id === shift.cleanerId);
          const warning = conflictMessage[shift.id];
          const isUrgent = shift.status === 'needs_reassignment';

          return (
            <div
              key={shift.id}
              className={`rounded-lg border p-3.5 transition ${
                isUrgent
                  ? 'border-red-300 bg-red-50/40'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-slate-900 px-2 py-0.5 text-xs font-semibold text-white">
                      {shift.startTime}–{shift.endTime}
                    </span>
                    <h3 className="font-semibold text-slate-900">{shift.customerName}</h3>
                    <ShiftStatusBadge status={shift.status} />
                  </div>

                  <p className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {shift.area}
                    </span>
                    {shift.notes && <span>• {shift.notes}</span>}
                  </p>
                </div>

                {shift.status !== 'completed' && shift.status !== 'escalated' && (
                  <button
                    type="button"
                    onClick={() => onEscalateShift(shift.id)}
                    className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Ilmoita asiakkaalle
                  </button>
                )}
              </div>

              {shift.status !== 'completed' && (
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-2.5">
                  <label
                    htmlFor={`cleaner-${shift.id}`}
                    className="text-xs font-medium text-slate-700"
                  >
                    Siivooja:
                  </label>
                  <select
                    id={`cleaner-${shift.id}`}
                    value={shift.cleanerId ?? ''}
                    onChange={(e) => handleSelectCleaner(shift, e.target.value)}
                    className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-900 focus:border-slate-500 focus:outline-none"
                  >
                    <option value="">— Ei määritetty —</option>
                    {cleaners.map((c) => {
                      const check = canAssignCleaner(c, shift, shifts);
                      const areaHint = c.area === shift.area ? 'Sama alue' : c.area;
                      const statusNote = !check.ok ? ` (${check.reason})` : ` • ${areaHint}`;
                      return (
                        <option key={c.id} value={c.id}>
                          {c.name}
                          {statusNote}
                        </option>
                      );
                    })}
                  </select>

                  {assignedCleaner && (
                    <span className="text-xs text-slate-500">
                      Nykyinen: <strong>{assignedCleaner.name}</strong>
                    </span>
                  )}
                </div>
              )}

              {warning && (
                <p className="mt-2 flex items-center gap-1.5 rounded-md bg-amber-50 px-2.5 py-1.5 text-xs font-medium text-amber-800 border border-amber-200">
                  <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
                  <span>{warning}</span>
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}