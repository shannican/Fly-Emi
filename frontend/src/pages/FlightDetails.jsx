import { useParams, Link } from "react-router-dom";
import { FaPlane, FaCalendarAlt, FaClock, FaUsers, FaRupeeSign } from "react-icons/fa";

const FlightDetails = () => {
  const { id } = useParams();
  
  // Parse flight data from URL
  let flight;
  try {
    flight = JSON.parse(decodeURIComponent(id));
  } catch {
    flight = {
      airline: "IndiGo",
      from: "Delhi",
      to: "Mumbai",
      departure: "08:30 AM",
      arrival: "10:45 AM",
      price: 5499,
      emi: 916,
      duration: "2h 15m",
      stops: 0,
    };
  }

  return (
    <div className="max-w-[1450px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/search" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6">
        ← Back to Search
      </Link>

      <div className="glass rounded-2xl p-6 md:p-8">
        <h1 className="text-2xl font-bold mb-6">Flight Details</h1>

        {/* Flight Info */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-teal-500/20 to-cyan-500/20 flex items-center justify-center">
                <FaPlane className="text-teal-400 text-2xl" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">{flight.airline}</h2>
                <p className="text-sm text-gray-400">{flight.stops === 0 ? "Direct Flight" : `${flight.stops} Stop`}</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
              <div>
                <p className="text-sm text-gray-400">From</p>
                <p className="text-lg font-semibold">{flight.from}</p>
                <p className="text-sm">{flight.departure}</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <FaClock />
                  <span>{flight.duration}</span>
                </div>
                <div className="w-20 h-[2px] bg-gradient-to-r from-teal-500/50 to-cyan-500/50 rounded-full mt-1" />
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-400">To</p>
                <p className="text-lg font-semibold">{flight.to}</p>
                <p className="text-sm">{flight.arrival}</p>
              </div>
            </div>
          </div>

          {/* Price & Booking */}
          <div className="flex flex-col justify-between">
            <div className="p-4 bg-gradient-to-r from-teal-500/10 to-cyan-500/10 rounded-xl border border-teal-500/20">
              <p className="text-sm text-gray-400">Total Price</p>
              <p className="text-3xl font-bold">₹{flight.price.toLocaleString()}</p>
              <p className="text-sm text-teal-400">EMI Available: ₹{flight.emi}/month</p>
            </div>

            <Link
              to="/passenger-details"
              state={{ flight }}
              className="mt-4 px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-semibold text-center hover:shadow-lg hover:shadow-teal-500/30 transition-all hover:scale-105"
            >
              Continue to Book
            </Link>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-white/5 rounded-xl">
            <FaCalendarAlt className="mx-auto text-teal-400 mb-1" />
            <p className="text-xs text-gray-400">Date</p>
            <p className="text-sm font-medium">Today</p>
          </div>
          <div className="text-center p-3 bg-white/5 rounded-xl">
            <FaUsers className="mx-auto text-teal-400 mb-1" />
            <p className="text-xs text-gray-400">Passengers</p>
            <p className="text-sm font-medium">1 Adult</p>
          </div>
          <div className="text-center p-3 bg-white/5 rounded-xl">
            <FaRupeeSign className="mx-auto text-teal-400 mb-1" />
            <p className="text-xs text-gray-400">Price per Adult</p>
            <p className="text-sm font-medium">₹{flight.price}</p>
          </div>
          <div className="text-center p-3 bg-white/5 rounded-xl">
            <FaClock className="mx-auto text-teal-400 mb-1" />
            <p className="text-xs text-gray-400">Duration</p>
            <p className="text-sm font-medium">{flight.duration}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightDetails;