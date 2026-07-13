import type { Ticket } from "./types"; // 👈 Добавили type

const mockTickets: Ticket[] = [
  {
    id: 1,
    from: 'SVO',
    to: 'LED',
    company: 'Победа',
    price: 12680,
    currency: 'RUB',
    time: { startTime: '12:00', endTime: '16:30' },
    duration: 270,
    date: '2026-07-15',
    connectionAmount: 1,
  },
  {
    id: 2,
    from: 'SVO',
    to: 'LED',
    company: 'Red Wings',
    price: 21500,
    currency: 'RUB',
    time: { startTime: '14:00', endTime: '16:00' },
    duration: 120,
    date: '2026-07-15',
    connectionAmount: null,
  },
  {
    id: 3,
    from: 'SVO',
    to: 'LED',
    company: 'S7 Airlines',
    price: 23995,
    currency: 'RUB',
    time: { startTime: '04:50', endTime: '13:30' },
    duration: 520,
    date: '2026-07-15',
    connectionAmount: 2,
  },
  {
    id: 4,
    from: 'SVO',
    to: 'LED',
    company: 'Победа',
    price: 8500,
    currency: 'RUB',
    time: { startTime: '08:00', endTime: '10:30' },
    duration: 150,
    date: '2026-07-16',
    connectionAmount: null,
  },
  {
    id: 5,
    from: 'SVO',
    to: 'LED',
    company: 'S7 Airlines',
    price: 18200,
    currency: 'RUB',
    time: { startTime: '19:00', endTime: '22:15' },
    duration: 195,
    date: '2026-07-16',
    connectionAmount: 1,
  },
  {
    id: 6,
    from: 'SVO',
    to: 'LED',
    company: 'Red Wings',
    price: 31000,
    currency: 'RUB',
    time: { startTime: '10:00', endTime: '20:00' },
    duration: 600,
    date: '2026-07-17',
    connectionAmount: 3,
  }
];

export const fetchTicketsFromApi = (): Promise<Ticket[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockTickets);
    }, 800); // Имитация задержки сети
  });
};