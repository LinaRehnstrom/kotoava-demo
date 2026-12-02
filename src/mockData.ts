import type { Cleaner, Shift } from './types';

const INITIAL_CLEANERS: Cleaner[] = [
  { id: 'c-1', name: 'Aino Virtanen', area: 'Kamppi & Punavuori', status: 'busy' },
  { id: 'c-2', name: 'Mikko Lindholm', area: 'Kamppi & Punavuori', status: 'available' },
  { id: 'c-3', name: 'Sanna Korhonen', area: 'Kallio & Sörnäinen', status: 'busy' },
  { id: 'c-4', name: 'Joonas Nieminen', area: 'Töölö & Meilahti', status: 'available' },
];

const INITIAL_SHIFTS: Shift[] = [
  {
    id: 's-1',
    customerName: 'Kallio Studio Oy',
    area: 'Kallio & Sörnäinen',
    startTime: '08:00',
    endTime: '10:00',
    cleanerId: 'c-3',
    status: 'completed',
    notes: 'Ovikoodi: 4182',
  },
  {
    id: 's-2',
    customerName: 'As Oy Fredrikinkatu 14',
    area: 'Kamppi & Punavuori',
    startTime: '09:30',
    endTime: '11:30',
    cleanerId: 'c-1',
    status: 'in_progress',
    notes: 'Porraskäytävä ja toimistotila',
  },
  {
    id: 's-3',
    customerName: 'Laaksonen (Kotisiivous)',
    area: 'Kamppi & Punavuori',
    startTime: '12:00',
    endTime: '14:00',
    cleanerId: 'c-1',
    status: 'scheduled',
    notes: 'Lemmikki kotona (kissa)',
  },
  {
    id: 's-4',
    customerName: 'Nordic Roastery Bar',
    area: 'Kamppi & Punavuori',
    startTime: '12:30',
    endTime: '14:30',
    cleanerId: 'c-2',
    status: 'scheduled',
    notes: 'Kahvilan asiakastilat',
  },
  {
    id: 's-5',
    customerName: 'Meilahden Hammasklinikka',
    area: 'Töölö & Meilahti',
    startTime: '11:00',
    endTime: '13:00',
    cleanerId: 'c-4',
    status: 'scheduled',
    notes: 'Tarkka aikataulu ennen iltapäivää',
  },
  {
    id: 's-6',
    customerName: 'Sörnäisten Design-toimisto',
    area: 'Kallio & Sörnäinen',
    startTime: '13:00',
    endTime: '15:00',
    cleanerId: 'c-3',
    status: 'scheduled',
    notes: 'Avainlukitus vastaanotossa',
  },
  {
    id: 's-7',
    customerName: 'Välimäki (Loppusiivous)',
    area: 'Töölö & Meilahti',
    startTime: '14:00',
    endTime: '16:30',
    cleanerId: null,
    status: 'needs_reassignment',
    notes: 'Aiempi varaus peruuntui aamulla',
  },
];

export function createInitialDemoState(): { cleaners: Cleaner[]; shifts: Shift[] } {
  return {
    cleaners: INITIAL_CLEANERS.map((cleaner) => ({ ...cleaner })),
    shifts: INITIAL_SHIFTS.map((shift) => ({ ...shift })),
  };
}