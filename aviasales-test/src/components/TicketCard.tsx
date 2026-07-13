import React from 'react';
import type { Ticket } from "../features/tickets/types"; // 👈 Добавили "type"

interface TicketCardProps {
  ticket: Ticket;
}

export const TicketCard: React.FC<TicketCardProps> = ({ ticket }) => {
  // Форматируем время в пути (например, "4 ч 30 мин")
  const formatDuration = (mins: number) => {
    const hours = Math.floor(mins / 60);
    const m = mins % 60;
    return `${hours} ч ${m > 0 ? m + ' мин' : ''}`;
  };

  // Красивый рендер логотипов авиакомпаний
  const renderLogo = (company: string) => {
    if (company === 'Победа') {
      return (
        <div className="flex items-center gap-1">
          <span className="text-[#00A1E7] font-extrabold italic text-lg tracking-tight">победа</span>
          <div className="flex gap-0.5">
            <span className="w-2 h-2 rounded-full bg-[#00A1E7]"></span>
            <span className="w-2 h-2 rounded-full bg-sky-300"></span>
            <span className="w-2 h-2 rounded-full bg-sky-200"></span>
          </div>
        </div>
      );
    }
    if (company === 'Red Wings') {
      return (
        <div className="flex items-center gap-1.5 font-bold text-red-600 italic tracking-wider text-base">
          <span className="text-xl">✈</span> RED WINGS
        </div>
      );
    }
    return (
      <div className="flex items-center gap-1.5">
        <span className="bg-[#A4C639] text-white font-black px-2 py-0.5 rounded-full text-xs">S7</span>
        <span className="text-gray-800 font-semibold text-sm">Airlines</span>
      </div>
    );
  };

  // Рендер количества пересадок
  const renderConnections = (amount: number | null) => {
    if (amount === null) return 'Без пересадок';
    if (amount === 1) return '1 пересадка';
    return `${amount} пересадки`;
  };

  return (
    <div className="bg-white rounded-xl p-5 md:p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col gap-5">
      {/* Шапка карточки */}
      <div className="flex justify-between items-center">
        <span className="text-2xl md:text-3xl font-extrabold text-[#4E148C]">
          {ticket.price.toLocaleString('ru-RU')} {ticket.currency === 'RUB' ? '₽' : ticket.currency}
        </span>
        {renderLogo(ticket.company)}
      </div>

      {/* Информационная сетка */}
      <div className="grid grid-cols-3 gap-4 text-left">
        <div>
          <p className="text-[10px] md:text-xs font-semibold text-gray-400 uppercase tracking-wider">
            {ticket.from} – {ticket.to}
          </p>
          <p className="text-xs md:text-sm font-medium text-gray-700 mt-1">
            {ticket.time.startTime} – {ticket.time.endTime}
          </p>
        </div>
        <div>
          <p className="text-[10px] md:text-xs font-semibold text-gray-400 uppercase tracking-wider">В пути</p>
          <p className="text-xs md:text-sm font-medium text-gray-700 mt-1">{formatDuration(ticket.duration)}</p>
        </div>
        <div>
          <p className="text-[10px] md:text-xs font-semibold text-gray-400 uppercase tracking-wider">Пересадки</p>
          <p className="text-xs md:text-sm font-medium text-gray-700 mt-1">
            {renderConnections(ticket.connectionAmount)}
          </p>
        </div>
      </div>
    </div>
  );
};