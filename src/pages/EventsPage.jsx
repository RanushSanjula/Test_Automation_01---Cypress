import EventForm from '../components/Events/EventForm';
import EventList from '../components/Events/EventList';

export default function EventsPage() {
  return (
    <div className="py-8">
      <div className="max-w-6xl mx-auto">
        <EventForm />
        <EventList />
      </div>
    </div>
  );
}