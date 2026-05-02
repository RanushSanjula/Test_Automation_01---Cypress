export default function TicketCalculator({ price, tickets, setTickets }) {
    const total = price * tickets;
  
    return (
      <div className="space-y-2">
        <div>
          <label htmlFor="tickets" className="block text-sm font-medium text-gray-700">
            Number of Tickets
          </label>
          <input
            type="number"
            id="tickets"
            min="1"
            value={tickets}
            onChange={(e) => setTickets(Number(e.target.value))}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
        </div>
        <div className="p-2 bg-gray-50 rounded-md">
          <p className="text-sm text-gray-600">Price per ticket: ${price}</p>
          <p className="text-lg font-semibold">Total: ${total}</p>
        </div>
      </div>
    );
  }