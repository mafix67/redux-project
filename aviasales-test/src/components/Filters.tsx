import React from 'react';
import { useAppDispatch, useAppSelector } from "../features/tickets/ticketsSlice";
import { toggleConnectionFilter, toggleCompanyFilter } from '../features/tickets/ticketsSlice';

export const Filters: React.FC = () => {
  const dispatch = useAppDispatch();
  const { connections, companies } = useAppSelector((state) => state.tickets.filters);

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Количество пересадок */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <h3 className="font-semibold text-gray-800 uppercase tracking-wider text-xs mb-4">Количество пересадок</h3>
        <div className="flex flex-col gap-3">
          {[
            { key: 'none', label: 'Без пересадок' },
            { key: 'one', label: '1 пересадка' },
            { key: 'two', label: '2 пересадки' },
            { key: 'three', label: '3 пересадки' },
          ].map((item) => (
            <label key={item.key} className="flex items-center gap-3 cursor-pointer text-sm text-gray-600 hover:text-gray-900 transition-colors">
              <input
                type="checkbox"
                checked={connections[item.key as keyof typeof connections]}
                onChange={() => dispatch(toggleConnectionFilter(item.key as any))}
                className="w-5 h-5 rounded border-gray-300 text-[#4E148C] focus:ring-[#4E148C] transition-all"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Компании */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <h3 className="font-semibold text-gray-800 uppercase tracking-wider text-xs mb-4">Компании</h3>
        <div className="flex flex-col gap-3">
          {[
            { key: 'pobeda', label: 'Победа' },
            { key: 'redwings', label: 'Red Wings' },
            { key: 's7', label: 'S7 Airlines' },
          ].map((item) => (
            <label key={item.key} className="flex items-center gap-3 cursor-pointer text-sm text-gray-600 hover:text-gray-900 transition-colors">
              <input
                type="radio"
                checked={companies[item.key as keyof typeof companies]}
                onClick={() => dispatch(toggleCompanyFilter(item.key as any))}
                onChange={() => {}}
                className="w-5 h-5 rounded-full border-gray-300 text-[#4E148C] focus:ring-[#4E148C] transition-all"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};