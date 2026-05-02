import FeedbackForm from '../components/Feedback/FeedbackForm';
import FeedbackList from '../components/Feedback/FeedbackList';

export default function FeedbackPage() {
  return (
    <div className="py-8">
      <div className="max-w-6xl mx-auto">
        <FeedbackForm />
        <FeedbackList />
      </div>
    </div>
  );
}