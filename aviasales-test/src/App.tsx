import React, { useEffect, useState } from 'react';
import { useAppDispatch } from "./features/tickets/ticketsSlice";
import { fetchTickets } from './features/tickets/ticketsSlice';
import { Filters } from './components/Filters';
import Tabs from "./components/Tabs"; // 👈 Убрали фигурные скобки!
import { TicketList } from './components/TicketList';

const App: React.FC = () => {
  const dispatch = useAppDispatch();
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchTickets());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-[#F3F7FA] pb-12 font-sans px-4">
      {/* Шапка с логотипом */}
      <header className="flex flex-col items-center py-8 gap-3">
        <div className="text-white bg-[#4E148C] p-3 rounded-full shadow-lg transform rotate-45 inline-block">
          <span className="text-2xl block transform -rotate-45">✈</span>
        </div>
        <h1 className="text-[#4E148C] font-extrabold text-xl tracking-wide uppercase">Поиск авиабилетов</h1>
      </header>

      {/* Основной контейнер */}
      <main className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Десктоп-версия фильтров (видна от md) */}
        <aside className="hidden md:block md:col-span-4">
          <Filters />
        </aside>

        {/* Адаптивная выпадающая панель фильтров на мобилках */}
        <div className="md:hidden w-full col-span-1">
          <div className="bg-[#4E148C] text-white rounded-xl overflow-hidden shadow-sm">
            <button
              onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
              className="w-full py-4 px-5 flex justify-between items-center font-bold text-sm tracking-wide transition-colors active:bg-[#3D106E]"
            >
              <span>Любая авиакомпания, любое кол-во пересадок</span>
              <span className="text-xs transition-transform duration-200">
                {isMobileFiltersOpen ? 'Скрыть настройки ▲' : 'Открыть настройки ▼'}
              </span>
            </button>
            {isMobileFiltersOpen && (
              <div className="p-4 bg-[#F3F7FA] border-t border-purple-800">
                <Filters />
              </div>
            )}
          </div>
        </div>

        {/* Контентная часть (Табы + Список) */}
        <section className="col-span-1 md:col-span-8 flex flex-col gap-5 w-full">
          <Tabs />
          <TicketList />
        </section>
      </main>
    </div>
  );
};

export default App;