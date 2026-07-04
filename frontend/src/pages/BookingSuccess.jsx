import { useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { FaCheckCircle, FaDownload, FaPrint, FaHome } from "react-icons/fa";

const BookingSuccess = () => {
  const location = useLocation();
  const { flight, passengers, selectedPlan } = location.state || {};

  useEffect(() => {
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, []);

  if (!flight) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Booking Not Found</h2>
        <Link to="/" className="text-teal-400 hover:text-teal-300">
          Go back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8 animate-fade-in-up">
        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 flex items-center justify-center mb-4">
          <FaCheckCircle className="text-4xl text-white" />
        </div>
        <h1 className="text-3xl font-bold mb-2">Booking Confirmed!</h1>
        <p className="text-gray-400">
          Your flight has been booked successfully. You will receive a confirmation email shortly.
        </p>
      </div>

      <div className="glass rounded-2xl p-6 md:p-8">
        {/* Booking Details */}
        <div className="space-y-4">
          <div className="flex justify-between items-center pb-4 border-b border-white/10">
            <div>
              <p className="text-sm text-gray-400">Booking Reference</p>
              <p className="font-mono text-lg font-semibold">FLY-{Math.random().toString(36).substring(2, 8).toUpperCase()}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400">Status</p>
              <p className="text-green-400 font-semibold">Confirmed</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between gap-4">
            <div>
              <p className="text-sm text-gray-400">Flight</p>
              <p className="font-semibold">{flight.airline}</p>
              <p className="text-sm text-gray-400">{flight.from} → {flight.to}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Departure</p>
              <p className="font-semibold">{flight.departure}</p>
              <p className="text-sm text-gray-400">{flight.duration}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Arrival</p>
              <p className="font-semibold">{flight.arrival}</p>
            </div>
          </div>

          <div className="border-t border-white/10 pt-4">
            <div className="flex justify-between">
              <span className="text-gray-400">Passengers</span>
              <span>{passengers?.length || 1}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Payment Plan</span>
              <span>{selectedPlan?.label || "Standard"}</span>
            </div>
            <div className="flex justify-between text-lg font-bold mt-2">
              <span>Total Paid</span>
              <span className="text-teal-400">₹{selectedPlan?.totalAmount || flight.price}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap gap-3">
          <button className="flex-1 px-6 py-3 glass rounded-xl font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-2">
            <FaDownload />
            Download Ticket
          </button>
          <button className="flex-1 px-6 py-3 glass rounded-xl font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-2">
            <FaPrint />
            Print
          </button>
          <Link
            to="/"
            className="flex-1 px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-teal-500/30 transition-all hover:scale-105 flex items-center justify-center gap-2"
          >
            <FaHome />
            Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccess;