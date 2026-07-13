import React from 'react';
import { useAppDispatch, useAppSelector } from "../features/tickets/ticketsSlice";
import { selectFilteredAndSortedTickets, showMoreTickets } from '../features/tickets/ticketsSlice';
import { TicketCard } from './TicketCard';

export const TicketList: React.FC = () => {
  const dispatch = useAppDispatch();
  const filteredTickets = useAppSelector(selectFilteredAndSortedTickets);
  const { status, visibleCount } = useAppSelector((state) => state.tickets);

  const displayedTickets = filteredTickets.slice(0, visibleCount);

  if (status === 'loading') {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#4E148C]"></div>
      </div>
    );
  }

  if (filteredTickets.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 text-center border border-gray-100 shadow-sm">
        <p className="text-gray-500 font-medium">Билетов, соответствующих вашим фильтрам, не найдено.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      {displayedTickets.map((ticket) => (
        <TicketCard key={ticket.id} ticket={ticket} />
      ))}

      {filteredTickets.length > visibleCount && (
        <button
          onClick={() => dispatch(showMoreTickets())}
          className="w-full bg-[#4E148C] hover:bg-[#3D106E] text-white py-4 rounded-xl font-bold tracking-wide transition-colors duration-200 mt-2 shadow-md"
        >
          Загрузить еще билеты
        </button>
      )}
    </div>
  );
};