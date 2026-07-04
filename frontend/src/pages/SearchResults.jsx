import { useState } from "react";
import FilterSidebar from "../components/FilterSidebar";
import FlightCard from "../components/FlightCard"; // Add this import
import { 
  FaFilter, 
  FaThList, 
  FaTh, 
  FaSortAmountDown, 
  FaArrowUp, 
  FaArrowDown,
  FaPlane,
  FaClock,
  FaCalendarAlt,
  FaUsers,
  FaCreditCard,
  FaShieldAlt,
  FaStar,
  FaRegHeart,
  FaHeart
} from "react-icons/fa";

const SearchResults = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("price");
  const [likedFlights, setLikedFlights] = useState([]);

  // Sample flight data
  const flights = [
    {
      id: 1,
      airline: "IndiGo",
      airlineCode: "6E",
      from: "Delhi",
      to: "Mumbai",
      departure: "08:30 AM",
      arrival: "10:45 AM",
      price: 5499,
      emi: 916,
      duration: "2h 15m",
      stops: 0,
      rating: 4.5,
      reviews: 1234,
    },
    {
      id: 2,
      airline: "Air India",
      airlineCode: "AI",
      from: "Delhi",
      to: "Goa",
      departure: "11:00 AM",
      arrival: "01:45 PM",
      price: 6299,
      emi: 1050,
      duration: "2h 45m",
      stops: 0,
      rating: 4.3,
      reviews: 876,
    },
    {
      id: 3,
      airline: "Akasa Air",
      airlineCode: "QP",
      from: "Mumbai",
      to: "Bangalore",
      departure: "03:15 PM",
      arrival: "05:00 PM",
      price: 4899,
      emi: 816,
      duration: "1h 45m",
      stops: 0,
      rating: 4.6,
      reviews: 543,
    },
    {
      id: 4,
      airline: "SpiceJet",
      airlineCode: "SG",
      from: "Delhi",
      to: "Mumbai",
      departure: "06:00 AM",
      arrival: "08:15 AM",
      price: 4599,
      emi: 766,
      duration: "2h 15m",
      stops: 1,
      rating: 4.0,
      reviews: 2341,
    },
    {
      id: 5,
      airline: "Vistara",
      airlineCode: "UK",
      from: "Delhi",
      to: "Bangalore",
      departure: "09:30 AM",
      arrival: "12:15 PM",
      price: 7899,
      emi: 1316,
      duration: "2h 45m",
      stops: 0,
      rating: 4.7,
      reviews: 1567,
    },
    {
      id: 6,
      airline: "GoFirst",
      airlineCode: "G8",
      from: "Mumbai",
      to: "Goa",
      departure: "02:00 PM",
      arrival: "03:30 PM",
      price: 3899,
      emi: 650,
      duration: "1h 30m",
      stops: 0,
      rating: 4.2,
      reviews: 987,
    },
  ];

  const toggleLike = (id) => {
    if (likedFlights.includes(id)) {
      setLikedFlights(likedFlights.filter(fId => fId !== id));
    } else {
      setLikedFlights([...likedFlights, id]);
    }
  };

  const getAirlineColor = (airline) => {
    const colors = {
      "IndiGo": "from-blue-600 to-blue-400",
      "Air India": "from-red-600 to-red-400",
      "Akasa Air": "from-purple-600 to-purple-400",
      "SpiceJet": "from-orange-600 to-orange-400",
      "Vistara": "from-teal-600 to-teal-400",
      "GoFirst": "from-green-600 to-green-400",
    };
    return colors[airline] || "from-gray-600 to-gray-400";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-3">
                <span className="gradient-text">Search Results</span>
                <span className="text-sm font-normal text-gray-400 bg-white/10 px-3 py-1 rounded-full border border-white/10">
                  {flights.length} flights
                </span>
              </h1>
              <p className="text-sm text-gray-400 mt-1 flex items-center gap-2">
                <FaCalendarAlt className="text-teal-400 text-xs" />
                Delhi → Mumbai • 26 July 2026 • 1 Passenger
              </p>
            </div>
            
            <div className="flex items-center gap-3 flex-wrap">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-white/10 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-teal-400 cursor-pointer appearance-none pl-4 pr-10"
              >
                <option value="price">Sort by: Price</option>
                <option value="duration">Sort by: Duration</option>
                <option value="departure">Sort by: Departure</option>
                <option value="rating">Sort by: Rating</option>
              </select>

              <div className="flex gap-1 bg-white/10 rounded-xl p-1 border border-white/10">
                <button
                  onClick={() => setViewMode("list")}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-all flex items-center gap-1.5 ${
                    viewMode === "list"
                      ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-lg shadow-teal-500/30"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <FaThList className="text-xs" />
                  <span className="hidden sm:inline">List</span>
                </button>
                <button
                  onClick={() => setViewMode("grid")}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-all flex items-center gap-1.5 ${
                    viewMode === "grid"
                      ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-lg shadow-teal-500/30"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <FaTh className="text-xs" />
                  <span className="hidden sm:inline">Grid</span>
                </button>
              </div>

              <button
                onClick={() => setIsFilterOpen(true)}
                className="md:hidden px-4 py-2 bg-white/10 border border-white/10 rounded-xl text-sm font-medium flex items-center gap-2 hover:border-teal-500/30 transition-all"
              >
                <FaFilter className="text-teal-400" />
                Filters
              </button>
            </div>
          </div>

          {/* Active Filters */}
          <div className="flex flex-wrap gap-2 mt-4">
            <span className="px-3 py-1.5 bg-teal-500/20 border border-teal-500/30 rounded-lg text-xs text-teal-400 flex items-center gap-1.5">
              <span>Direct Flights</span>
              <button className="hover:text-white transition-colors">×</button>
            </span>
            <span className="px-3 py-1.5 bg-blue-500/20 border border-blue-500/30 rounded-lg text-xs text-blue-400 flex items-center gap-1.5">
              <span>₹0 - ₹10,000</span>
              <button className="hover:text-white transition-colors">×</button>
            </span>
            <span className="px-3 py-1.5 bg-purple-500/20 border border-purple-500/30 rounded-lg text-xs text-purple-400 flex items-center gap-1.5">
              <span>IndiGo, Air India</span>
              <button className="hover:text-white transition-colors">×</button>
            </span>
            <button className="px-3 py-1.5 text-xs text-gray-400 hover:text-white transition-colors border border-dashed border-white/20 rounded-lg">
              Clear All
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col md:flex-row gap-6">
          {/* Filter Sidebar */}
          <div className="hidden md:block md:w-64 lg:w-72 flex-shrink-0">
            <div className="sticky top-24">
              <FilterSidebar isOpen={true} onClose={() => {}} />
            </div>
          </div>

          {/* Flight Results */}
          <div className="flex-1">
            {/* Results Stats */}
            <div className="flex items-center justify-between mb-4 text-sm text-gray-400">
              <span>Showing 1-6 of {flights.length} flights</span>
              <div className="flex items-center gap-2">
                <button className="p-1.5 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                  <FaArrowUp className="text-xs" />
                </button>
                <button className="p-1.5 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                  <FaArrowDown className="text-xs" />
                </button>
              </div>
            </div>

            {/* Flight Results */}
            <div className={viewMode === "grid" 
              ? "grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-5" 
              : "space-y-4"
            }>
              {flights.map((flight, index) => (
                <div
                  key={flight.id}
                  className="animate-fade-in-up group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {viewMode === "grid" ? (
                    // Grid Card
                    <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-teal-500/40 transition-all duration-500 hover:shadow-2xl hover:shadow-teal-500/20 overflow-hidden h-full">
                      {/* Airline Color Bar */}
                      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${getAirlineColor(flight.airline)}`} />
                      
                     

                      <div className="p-4 sm:p-5">
                        {/* Airline & Rating */}
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${getAirlineColor(flight.airline)}/20 flex items-center justify-center border border-white/10`}>
                              <FaPlane className={`text-${flight.airline.toLowerCase().includes('indigo') ? 'blue' : flight.airline.toLowerCase().includes('air india') ? 'red' : 'teal'}-400 text-lg`} />
                            </div>
                            <div>
                              <h3 className="text-white font-semibold text-base">
                                {flight.airline}
                              </h3>
                              <div className="flex items-center gap-1.5 text-xs text-gray-400">
                                <span>{flight.airlineCode}</span>
                                <span className="w-1 h-1 bg-gray-600 rounded-full" />
                                <span>{flight.stops === 0 ? 'Direct' : `${flight.stops} Stop`}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 bg-yellow-500/10 px-2 py-1 rounded-lg">
                            <FaStar className="text-yellow-400 text-xs" />
                            <span className="text-white text-sm font-medium">{flight.rating}</span>
                            <span className="text-gray-400 text-xs">({flight.reviews})</span>
                          </div>
                        </div>

                        {/* Route */}
                        <div className="bg-white/5 rounded-xl p-3 mb-3 border border-white/5">
                          <div className="flex items-center justify-between">
                            <div className="text-center flex-1">
                              <div className="text-xs text-gray-400">From</div>
                              <div className="text-white font-bold text-lg">{flight.from}</div>
                              <div className="text-xs text-gray-500">{flight.departure}</div>
                            </div>
                            <div className="flex flex-col items-center px-2 flex-1">
                              <div className="relative w-full flex items-center">
                                <div className="flex-1 h-0.5 bg-gradient-to-r from-teal-500/50 via-cyan-500/50 to-teal-500/50" />
                                <div className="absolute left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-teal-500 rounded-full border-2 border-slate-900 shadow-lg shadow-teal-500/30" />
                              </div>
                              <div className="text-[10px] text-gray-400 mt-1">{flight.duration}</div>
                            </div>
                            <div className="text-center flex-1">
                              <div className="text-xs text-gray-400">To</div>
                              <div className="text-white font-bold text-lg">{flight.to}</div>
                              <div className="text-xs text-gray-500">{flight.arrival}</div>
                            </div>
                          </div>
                        </div>

                        {/* Price & Action */}
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-xl font-bold text-white">
                              ₹{flight.price.toLocaleString()}
                            </div>
                            <div className="flex items-center gap-1.5 text-xs">
                              <FaCreditCard className="text-teal-400" />
                              <span className="text-teal-400">or ₹{flight.emi}/mo</span>
                            </div>
                          </div>
                          <button className="px-5 py-2.5 bg-gradient-to-r from-teal-600 to-cyan-600 text-white text-sm font-medium rounded-xl hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-teal-500/30 flex items-center gap-2">
                            <span>Book Now</span>
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                          </button>
                        </div>

                        {/* EMI Badge */}
                        <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <FaShieldAlt className="text-teal-400 text-xs" />
                            <span className="text-xs text-gray-400">Secure Booking</span>
                          </div>
                          <div className="px-2 py-0.5 bg-teal-500/20 border border-teal-500/20 rounded-lg">
                            <span className="text-[10px] text-teal-400 font-medium">No Cost EMI</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    // List View - Use FlightCard component
                    <FlightCard 
                      flight={{
                        airline: flight.airline,
                        from: flight.from,
                        to: flight.to,
                        departure: flight.departure,
                        arrival: flight.arrival,
                        price: flight.price,
                        emi: flight.emi,
                        duration: flight.duration,
                        stops: flight.stops,
                      }} 
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
              <p className="text-sm text-gray-400">
                Showing <span className="text-white">1-6</span> of <span className="text-white">24</span> flights
              </p>
              <div className="flex items-center gap-2">
                <button className="px-4 py-2 bg-white/10 rounded-xl text-sm font-medium hover:bg-white/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                  Previous
                </button>
                <div className="flex gap-1">
                  <button className="w-9 h-9 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 text-white text-sm font-medium shadow-lg shadow-teal-500/30">
                    1
                  </button>
                  <button className="w-9 h-9 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                    2
                  </button>
                  <button className="w-9 h-9 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                    3
                  </button>
                  <button className="w-9 h-9 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                    ...
                  </button>
                  <button className="w-9 h-9 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                    8
                  </button>
                </div>
                <button className="px-4 py-2 bg-white/10 rounded-xl text-sm font-medium hover:bg-white/20 transition-all">
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {isFilterOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsFilterOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-80 bg-slate-900/95 backdrop-blur-xl shadow-2xl border-l border-white/10 animate-slide-in-right">
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">Filters</h3>
                <button onClick={() => setIsFilterOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <FilterSidebar isOpen={true} onClose={() => setIsFilterOpen(false)} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchResults;