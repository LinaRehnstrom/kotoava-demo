import { useState } from 'react';
import { AlertTriangle, CalendarCheck, RotateCcw } from 'lucide-react';
import { CleanerSidebar } from './components/CleanerSidebar';
import { ShiftBoard } from './components/ShiftBoard';
import { createInitialDemoState } from './mockData';
import type { Cleaner, Shift } from './types';
import { markCleanerSickInState, syncCleanerStatuses } from './utils/scheduleLogic';

export default function App() {
  const [{ cleaners, shifts }, setDemoState] = useState<{
    cleaners: Cleaner[];
    shifts: Shift[];
  }>(() => createInitialDemoState());

  const handleResetDemo = () => {
    setDemoState(createInitialDemoState());
  };

  const handleMarkCleanerSick = (cleanerId: string) => {
    setDemoState((prev) => {
      const result = markCleanerSickInState(cleanerId, prev.cleaners, prev.shifts);
      return {
        cleaners: syncCleanerStatuses(result.cleaners, result.shifts),
        shifts: result.shifts,
      };
    });
  };

  const handleAssignCleaner = (shiftId: string, cleanerId: string | null) => {
    setDemoState((prev) => {
      const updatedShifts = prev.shifts.map((shift) => {
        if (shift.id !== shiftId) return shift;
        return {
          ...shift,
          cleanerId,
          status: cleanerId ? ('scheduled' as const) : ('needs_reassignment' as const),
        };
      });

      return {
        cleaners: syncCleanerStatuses(prev.cleaners, updatedShifts),
        shifts: updatedShifts,
      };
    });
  };

  const handleEscalateShift = (shiftId: string) => {
    setDemoState((prev) => {
      const updatedShifts = prev.shifts.map((shift) =>
        shift.id === shiftId ? { ...shift, status: 'escalated' as const } : shift
      );

      return {
        cleaners: syncCleanerStatuses(prev.cleaners, updatedShifts),
        shifts: updatedShifts,
      };
    });
  };

  const urgentCount = shifts.filter((s) => s.status === 'needs_reassignment').length;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <div>
            <div className="flex items-center gap-2">
              <CalendarCheck className="h-5 w-5 text-slate-800" />
              <h1 className="text-lg font-bold tracking-tight">
                Kotoava — Vuorojen toiminnanohjaus (Demo)
              </h1>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              Kuvitteellinen demoympäristö siivousvuorojen ja poikkeustilanteiden hallintaan
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
                urgentCount > 0
                  ? 'bg-red-50 text-red-700 border border-red-200'
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              }`}
            >
              <AlertTriangle className="h-4 w-4" />
              <span>Avoinna / uudelleenjaettavana: {urgentCount}</span>
            </div>

            <button
              type="button"
              onClick={handleResetDemo}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Palauta esimerkkidata
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-4 py-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <CleanerSidebar
            cleaners={cleaners}
            shifts={shifts}
            onMarkSick={handleMarkCleanerSick}
          />
        </div>
        <div className="lg:col-span-8">
          <ShiftBoard
            shifts={shifts}
            cleaners={cleaners}
            onAssignCleaner={handleAssignCleaner}
            onEscalateShift={handleEscalateShift}
          />
        </div>
      </main>
    </div>
  );
}