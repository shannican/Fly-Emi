import { Link } from "react-router-dom";
import { FaPlane, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

const MyBookings = () => {
  // Sample bookings data
  const bookings = [
    {
      id: "FLY-ABC123",
      airline: "IndiGo",
      from: "Delhi",
      to: "Mumbai",
      date: "2024-12-25",
      status: "Confirmed",
      price: 5499,
    },
    {
      id: "FLY-DEF456",
      airline: "Air India",
      from: "Delhi",
      to: "Goa",
      date: "2024-12-30",
      status: "Pending",
      price: 6299,
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Confirmed":
        return "text-green-400 bg-green-500/10 border-green-500/20";
      case "Pending":
        return "text-yellow-400 bg-yellow-500/10 border-yellow-500/20";
      case "Cancelled":
        return "text-red-400 bg-red-500/10 border-red-500/20";
      default:
        return "text-gray-400 bg-white/5 border-white/10";
    }
  };

  return (
    <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">My Bookings</h1>
        <Link
          to="/search"
          className="px-4 py-2 glass rounded-xl text-sm font-medium hover:bg-white/10 transition-all"
        >
          Book New Flight
        </Link>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-20 h-20 mx-auto rounded-full bg-white/5 flex items-center justify-center mb-4">
            <FaPlane className="text-3xl text-gray-600" />
          </div>
          <h2 className="text-xl font-semibold mb-2">No Bookings Yet</h2>
          <p className="text-gray-400 mb-4">Start your journey with FlyEMI today!</p>
          <Link
            to="/search"
            className="px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-teal-500/30 transition-all hover:scale-105 inline-block"
          >
            Search Flights
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="glass rounded-2xl p-6 hover:shadow-glow transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-teal-500/20 to-cyan-500/20 flex items-center justify-center">
                    <FaPlane className="text-teal-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{booking.airline}</h3>
                    <p className="text-sm text-gray-400">{booking.id}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-400">From</p>
                    <p className="font-semibold">{booking.from}</p>
                  </div>
                  <div className="text-gray-400">→</div>
                  <div className="text-center">
                    <p className="text-sm text-gray-400">To</p>
                    <p className="font-semibold">{booking.to}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-400">Date</p>
                    <p className="font-semibold">{booking.date}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-400">Price</p>
                    <p className="font-semibold">₹{booking.price}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(booking.status)}`}>
                    {booking.status}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/10 flex gap-3">
                <button className="px-4 py-2 glass rounded-lg text-sm hover:bg-white/10 transition-all">
                  View Details
                </button>
                <button className="px-4 py-2 glass rounded-lg text-sm hover:bg-white/10 transition-all">
                  Download Ticket
                </button>
                {booking.status === "Pending" && (
                  <button className="px-4 py-2 bg-red-500/10 text-red-400 rounded-lg text-sm hover:bg-red-500/20 transition-all">
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;