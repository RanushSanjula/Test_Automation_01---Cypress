import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { toast } from 'react-toastify';


const today = new Date().toISOString().split("T")[0];
export default function EventForm() {
  const { currentUser } = useAuth();
  const [eventName, setEventName] = useState('');
  const [eventDescription, setEventDescription] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [location, setLocation] = useState('');
  const [ticketPrice, setTicketPrice] = useState(0);


  async function handleSubmit(e) {
    e.preventDefault();
    
    if (!currentUser) {
      toast.error('Please login to submit events');
      return;
    }

    // Validate ticket price
    if (ticketPrice < 0) {
      toast.error('Ticket price cannot be negative');
      return;
    }

    try {
      await addDoc(collection(db, 'events'), {
        name: eventName,
        description: eventDescription,
        date: eventDate,
        time: eventTime,
        location,
        price: Number(ticketPrice), // Ensure it's stored as a number
        createdBy: currentUser.uid,
        createdAt: serverTimestamp(),
      });
      toast.success('Event submitted successfully!');
      // Reset form
      setEventName('');
      setEventDescription('');
      setEventDate('');
      setEventTime('');
      setLocation('');
      setTicketPrice(0);
    } catch (error) {
      toast.error('Failed to submit event: ' + error.message);
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Submit Event</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="eventName" className="block text-sm font-medium text-gray-700">
            Event Name
          </label>
          <input
            type="text"
            id="eventName"
            value={eventName}
            onChange={(e) => setEventName(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
        </div>
        <div>
          <label htmlFor="eventDescription" className="block text-sm font-medium text-gray-700">
            Event Description (Optional)
          </label>
          <textarea
            id="eventDescription"
            rows="3"
            value={eventDescription}
            onChange={(e) => setEventDescription(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
        </div>
        <div>
      <label htmlFor="eventDate" className="block text-sm font-medium text-gray-700">
        Event Date
      </label>
      <input
        type="date"
        id="eventDate"
        value={eventDate}
        onChange={(e) => setEventDate(e.target.value)}
        min={today}
        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        required
      />
    </div>
        <div>
          <label htmlFor="eventTime" className="block text-sm font-medium text-gray-700">
            Event Time
          </label>
          <input
            type="time"
            id="eventTime"
            value={eventTime}
            onChange={(e) => setEventTime(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
        </div>
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700">
            Location
          </label>
          <input
            type="text"
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
        </div>
        <div>
          <label htmlFor="ticketPrice" className="block text-sm font-medium text-gray-700">
            Ticket Price ($)
          </label>
          <input
            type="number"
            id="ticketPrice"
            min="0"
            step="0.01"
            value={ticketPrice}
            onChange={(e) => setTicketPrice(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Submit Event
        </button>
      </form>
    </div>
  );
}