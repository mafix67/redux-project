import { useAppDispatch, useAppSelector } from '../features/tickets/ticketsSlice';
import type { SortType } from "../features/tickets/types"; // 👈 Добавили "type"

export default function Tabs() {
  const dispatch = useAppDispatch();
  // Предполагаем, что в слайсе состояние сортировки хранится в state.tickets.sortBy
  const currentSort = useAppSelector((state) => state.tickets.sortBy);

  const handleSortChange = (sortType: SortType) => {
    dispatch({ type: 'tickets/setSortBy', payload: sortType });
  };

  const tabs: { id: SortType; label: string }[] = [
    { id: 'cheapest', label: 'Самый дешевый' },
    { id: 'fastest', label: 'Самый быстрый' },
    { id: 'optimal', label: 'Оптимальный' },
  ];

  return (
    <div className="flex w-full rounded-lg border border-gray-200 bg-white overflow-hidden mb-5">
      {tabs.map((tab) => {
        const isActive = currentSort === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleSortChange(tab.id)}
            className={`flex-1 py-3 px-4 text-center text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer border-r border-gray-200 last:border-r-0 ${
              isActive
                ? 'bg-blue-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}