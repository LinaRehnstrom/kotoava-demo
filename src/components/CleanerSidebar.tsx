import { AlertTriangle, CheckCircle2, Clock, MapPin, UserX } from 'lucide-react';
import type { Cleaner, CleanerStatus, Shift } from '../types';

interface CleanerSidebarProps {
  cleaners: Cleaner[];
  shifts: Shift[];
  onMarkSick: (cleanerId: string) => void;
}

function CleanerStatusBadge({ status }: { status: CleanerStatus }) {
  if (status === 'sick') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-700">
        <UserX className="h-3.5 w-3.5" />
        Sairas
      </span>
    );
  }

  if (status === 'busy') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
        <Clock className="h-3.5 w-3.5" />
        Vuoroja tänään
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
      <CheckCircle2 className="h-3.5 w-3.5" />
      Vapaa
    </span>
  );
}

export function CleanerSidebar({ cleaners, shifts, onMarkSick }: CleanerSidebarProps) {
  return (
    <aside className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-900">Siivoojat</h2>
        <span className="text-xs text-slate-500">{cleaners.length} hlöä</span>
      </div>

      <div className="space-y-3">
        {cleaners.map((cleaner) => {
          const assignedShifts = shifts.filter(
            (s) => s.cleanerId === cleaner.id && s.status !== 'completed'
          );

          return (
            <div
              key={cleaner.id}
              className="rounded-lg border border-slate-200 bg-slate-50/60 p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-medium text-slate-900">{cleaner.name}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>{cleaner.area}</span>
                  </p>
                </div>
                <CleanerStatusBadge status={cleaner.status} />
              </div>

              <div className="mt-2.5 flex items-center justify-between border-t border-slate-200/80 pt-2 text-xs">
                <span className="text-slate-600">
                  Avoimia/käynnissä olevia vuoroja: <strong>{assignedShifts.length}</strong>
                </span>

                {cleaner.status !== 'sick' ? (
                  <button
                    type="button"
                    onClick={() => onMarkSick(cleaner.id)}
                    className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-white px-2 py-1 font-medium text-red-700 transition hover:bg-red-50"
                  >
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Merkitse sairaaksi
                  </button>
                ) : (
                  <span className="text-[11px] font-medium text-red-600">
                    Vuorot vapautettu
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}