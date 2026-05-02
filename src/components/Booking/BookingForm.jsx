import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { addDoc, collection, serverTimestamp, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import TicketCalculator from './TicketCalculator';

export default function BookingPage() {
  const { currentUser } = useAuth();
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState();
  const [tickets, setTickets] = useState();
  const [bookingDate, setBookingDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [userBookings, setUserBookings] = useState([]);
  const [bookingsLoading, setBookingsLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch events from Firestore
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'events'));
        const eventsData = [];
        querySnapshot.forEach((doc) => {
          eventsData.push({ id: doc.id, ...doc.data() });
        });
        setEvents(eventsData);
        if (eventsData.length > 0) {
          setSelectedEvent(eventsData[0].id);
        }
        setLoading(false);
      } catch (error) {
        console.error('Error fetching events: ', error);
        toast.error('Failed to load events');
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Fetch user's bookings
  useEffect(() => {
    if (!currentUser) return;

    const fetchUserBookings = async () => {
      try {
        const q = query(
          collection(db, 'bookings'),
          where('userId', '==', currentUser.uid)
        );
        const querySnapshot = await getDocs(q);
        const bookingsData = [];
        querySnapshot.forEach((doc) => {
          bookingsData.push({ id: doc.id, ...doc.data() });
        });
        setUserBookings(bookingsData);
      } catch (error) {
        console.error('Error fetching bookings: ', error);
        toast.error('Failed to load your bookings');
      } finally {
        setBookingsLoading(false);
      }
    };

    fetchUserBookings();
  }, [currentUser]);

  const selectedEventData = events.find(event => event.id === selectedEvent);

  async function handleSubmit(e) {
    e.preventDefault();
    
    if (!currentUser) {
      toast.error('Please login to book events');
      navigate('/auth');
      return;
    }

    if (!selectedEventData) {
      toast.error('Please select an event');
      return;
    }

    try {
      await addDoc(collection(db, 'bookings'), {
        userId: currentUser.uid,
        eventId: selectedEvent,
        eventName: selectedEventData.name,
        userName: currentUser.email,
        tickets,
        totalPrice: selectedEventData.price * tickets,
        bookingDate: bookingDate || serverTimestamp(),
        createdAt: serverTimestamp(),
      });
      toast.success('Booking successful!');
      // Refresh bookings after new booking
      const q = query(
        collection(db, 'bookings'),
        where('userId', '==', currentUser.uid)
      );
      const querySnapshot = await getDocs(q);
      const bookingsData = [];
      querySnapshot.forEach((doc) => {
        bookingsData.push({ id: doc.id, ...doc.data() });
      });
      setUserBookings(bookingsData);
      
      // Reset form
      setTickets(1);
      setBookingDate('');
    } catch (error) {
      toast.error('Booking failed: ' + error.message);
    }
  }

  if (loading) {
    return (
      <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md text-center">
        Loading events...
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md text-center">
        No events available for booking.
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-bold mb-6 text-center">Event Booking</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Existing form fields */}
          <div>
            <label htmlFor="event" className="block text-sm font-medium text-gray-700">
              Event Name
            </label>
            <select
              id="event"
              value={selectedEvent}
              onChange={(e) => setSelectedEvent(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            >
              {events.map(event => (
                <option key={event.id} value={event.id}>
                  {event.name} (${event.price || 0})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="userName" className="block text-sm font-medium text-gray-700">
              User Name
            </label>
            <input
              type="text"
              id="userName"
              required
             
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          {selectedEventData && (
            <TicketCalculator 
              price={selectedEventData.price} 
              tickets={tickets} 
              setTickets={setTickets} 
            />
          )}
          <div>
            <label htmlFor="bookingDate" className="block text-sm font-medium text-gray-700">
              Booking Date
            </label>
            <input
              type="date"
              id="bookingDate"
              value={bookingDate}
              onChange={(e) => setBookingDate(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Book Now
          </button>
        </form>
      </div>

      {/* Bookings List Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-6 text-center">Your Bookings</h2>
        {bookingsLoading ? (
          <div className="text-center py-4">Loading your bookings...</div>
        ) : userBookings.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Event</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tickets</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {userBookings.map((booking) => (
                  <tr key={booking.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{booking.eventName}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                      {booking.tickets}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                      ${booking.totalPrice.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                      {booking.bookingDate || 'N/A'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
            </svg>
            <h3 className="mt-2 text-lg font-medium text-gray-900">No bookings yet</h3>
            <p className="mt-1 text-gray-500">Book an event to see it listed here.</p>
          </div>
        )}
      </div>
    </div>
  );
}


