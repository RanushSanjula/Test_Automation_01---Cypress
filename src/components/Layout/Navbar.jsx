import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { currentUser, logout } = useAuth();

  return (
    <nav className="bg-indigo-600 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <Link to="/" className="text-xl font-bold">
              EventBooking
            </Link>
            <Link to="/booking" className="hover:bg-indigo-700 px-3 py-2 rounded-md">
              Book Event
            </Link>
            <Link to="/events" className="hover:bg-indigo-700 px-3 py-2 rounded-md">
              Events
            </Link>
            <Link to="/feedback" className="hover:bg-indigo-700 px-3 py-2 rounded-md">
              Feedback
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            {currentUser ? (
              <>
                <span className="text-sm">Welcome, {currentUser.email}</span>
                <button
                  onClick={logout}
                  className="bg-indigo-800 hover:bg-indigo-900 px-3 py-2 rounded-md text-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/auth"
                className="bg-indigo-800 hover:bg-indigo-900 px-3 py-2 rounded-md text-sm"
              >
                Login/Register
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}