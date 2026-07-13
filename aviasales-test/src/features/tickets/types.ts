export interface TicketTime {
  startTime: string;
  endTime: string;
}

export interface Ticket {
  id: number;
  from: string;
  to: string;
  company: string;
  price: number;
  currency: 'RUB';
  time: TicketTime;
  duration: number; // в минутах
  date: string;
  connectionAmount: number | null; // null = без пересадок
}

export type SortType = 'cheapest' | 'fastest' | 'optimal';

export interface FiltersState {
  connections: {
    none: boolean;
    one: boolean;
    two: boolean;
    three: boolean;
  };
  companies: {
    pobeda: boolean;
    redwings: boolean;
    s7: boolean;
  };
}