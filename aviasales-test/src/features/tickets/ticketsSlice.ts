import { createSlice, createAsyncThunk, createEntityAdapter, type PayloadAction, configureStore } from "@reduxjs/toolkit";
import type { Ticket, SortType, FiltersState } from "./types";
import { fetchTicketsFromApi } from './mockApi';


// Настройка Entity Adapter
const ticketsAdapter = createEntityAdapter<Ticket>({
  selectId: (ticket) => ticket.id,
  // По умолчанию сортируем по цене (как базовая сортировка)
  sortComparer: (a, b) => a.price - b.price,
});

// Асинхронный Thunk для получения билетов
export const fetchTickets = createAsyncThunk<Ticket[], void>(
  'tickets/fetchTickets',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchTicketsFromApi();
      return response;
    } catch (error) {
      return rejectWithValue('Не удалось загрузить билеты');
    }
  }
);

interface AdditionalState {
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  sortBy: SortType;
  visibleCount: number; // Для пагинации ("Показать еще")
  filters: FiltersState;
}

const initialState = ticketsAdapter.getInitialState<AdditionalState>({
  status: 'idle',
  error: null,
  sortBy: 'cheapest',
  visibleCount: 3, // Согласно макету, показываем по 3 билета
  filters: {
    connections: { none: true, one: true, two: true, three: true },
    companies: { pobeda: true, redwings: true, s7: true }
  }
});

const ticketsSlice = createSlice({
  name: 'tickets',
  initialState,
  reducers: {
    setSortBy(state, action: PayloadAction<SortType>) {
      state.sortBy = action.payload;
    },
    toggleConnectionFilter(state, action: PayloadAction<keyof FiltersState['connections']>) {
      state.filters.connections[action.payload] = !state.filters.connections[action.payload];
    },
    toggleCompanyFilter(state, action: PayloadAction<keyof FiltersState['companies']>) {
      state.filters.companies[action.payload] = !state.filters.companies[action.payload];
    },
    showMoreTickets(state) {
      state.visibleCount += 3;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTickets.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTickets.fulfilled, (state, action) => {
        state.status = 'succeeded';
        ticketsAdapter.setAll(state, action.payload);
      })
      .addCase(fetchTickets.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      });
  }
});

export const { setSortBy, toggleConnectionFilter, toggleCompanyFilter, showMoreTickets } = ticketsSlice.actions;

// Стандартные селекторы адаптера
export const { selectAll: selectAllTickets } = ticketsAdapter.getSelectors<RootState>(
  (state) => state.tickets
);

// Мемоизированная фильтрация и сортировка
export const selectFilteredAndSortedTickets = (state: RootState) => {
  const allTickets = selectAllTickets(state);
  const { filters, sortBy } = state.tickets;

  // 1. Фильтрация
  const filtered = allTickets.filter((ticket) => {
    // Фильтр по пересадкам
    const conn = ticket.connectionAmount;
    let connPasses = false;
    if (conn === null && filters.connections.none) connPasses = true;
    if (conn === 1 && filters.connections.one) connPasses = true;
    if (conn === 2 && filters.connections.two) connPasses = true;
    if (conn === 3 && filters.connections.three) connPasses = true;

    // Фильтр по авиакомпаниям
    const comp = ticket.company.toLowerCase().replace(/\s+/g, '');
    let compPasses = false;
    if (comp === 'победа' && filters.companies.pobeda) compPasses = true;
    if (comp === 'redwings' && filters.companies.redwings) compPasses = true;
    if (comp === 's7airlines' && filters.companies.s7) compPasses = true;

    return connPasses && compPasses;
  });

  // 2. Сортировка
  return [...filtered].sort((a, b) => {
    if (sortBy === 'cheapest') {
      return a.price - b.price;
    }
    if (sortBy === 'fastest') {
      return a.duration - b.duration;
    }
    if (sortBy === 'optimal') {
      // Оптимальный: баланс цены и количества пересадок
      const scoreA = a.price + (a.connectionAmount || 0) * 4000;
      const scoreB = b.price + (b.connectionAmount || 0) * 4000;
      return scoreA - scoreB;
    }
    return 0;
  });
};

export default ticketsSlice.reducer;

import { useDispatch, useSelector } from "react-redux";
import type { TypedUseSelectorHook } from "react-redux"; // 👈 Вынесли тип отдельно

// Конфигурируем стор прямо здесь
export const store = configureStore({
  reducer: {
    tickets: ticketsSlice.reducer,
  },
});

// Экспортируем типы
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Экспортируем хуки для компонентов
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;