import { useState } from "react";
import { FaPlane, FaCalendarAlt, FaUsers, FaSearch, FaExchangeAlt } from "react-icons/fa";
import { MdAirplaneTicket } from "react-icons/md";

const SearchForm = () => {
  const [tripType, setTripType] = useState("oneway");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [departDate, setDepartDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState(1);

  const popularRoutes = [
    { from: "Delhi", to: "Mumbai" },
    { from: "Delhi", to: "Goa" },
    { from: "Mumbai", to: "Bangalore" },
    { from: "Chennai", to: "Hyderabad" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log({ tripType, from, to, departDate, returnDate, passengers });
    // Add your search logic here
  };

  const swapCities = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="glass rounded-2xl p-6 md:p-8 shadow-xl shadow-teal-500/5 border border-white/10">
      <form onSubmit={handleSearch}>
        {/* Trip Type Toggle */}
        <div className="flex gap-3 mb-6">
          {["oneway", "round"].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setTripType(type)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                tripType === type
                  ? "bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg shadow-teal-500/25"
                  : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {type === "oneway" ? "One Way" : "Round Trip"}
            </button>
          ))}
        </div>

        {/* Search Fields */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {/* From */}
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-teal-400">
              <FaPlane className="text-sm" />
            </div>
            <input
              type="text"
              placeholder="From"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full pl-9 pr-8 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-teal-500/50 focus:ring-2 focus:ring-teal-500/20 transition-all text-sm"
              required
            />
            {from && to && (
              <button
                type="button"
                onClick={swapCities}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-teal-400 transition-colors"
              >
                <FaExchangeAlt className="text-xs" />
              </button>
            )}
          </div>

          {/* To */}
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400">
              <MdAirplaneTicket className="text-sm" />
            </div>
            <input
              type="text"
              placeholder="To"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full pl-9 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-teal-500/50 focus:ring-2 focus:ring-teal-500/20 transition-all text-sm"
              required
            />
          </div>

          {/* Departure Date */}
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400">
              <FaCalendarAlt className="text-sm" />
            </div>
            <input
              type="date"
              value={departDate}
              min={today}
              onChange={(e) => setDepartDate(e.target.value)}
              className="w-full pl-9 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-teal-500/50 focus:ring-2 focus:ring-teal-500/20 transition-all text-sm [&::-webkit-calendar-picker-indicator]:invert [&::-webkit-calendar-picker-indicator]:opacity-70"
              required
            />
          </div>

          {/* Return Date */}
          {tripType === "round" && (
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400">
                <FaCalendarAlt className="text-sm" />
              </div>
              <input
                type="date"
                value={returnDate}
                min={departDate || today}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full pl-9 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-teal-500/50 focus:ring-2 focus:ring-teal-500/20 transition-all text-sm [&::-webkit-calendar-picker-indicator]:invert [&::-webkit-calendar-picker-indicator]:opacity-70"
                required={tripType === "round"}
              />
            </div>
          )}

          {/* Passengers */}
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-yellow-400">
              <FaUsers className="text-sm" />
            </div>
            <select
              value={passengers}
              onChange={(e) => setPassengers(Number(e.target.value))}
              className="w-full pl-9 pr-8 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-teal-500/50 focus:ring-2 focus:ring-teal-500/20 transition-all appearance-none cursor-pointer text-sm"
            >
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <option key={num} value={num} className="bg-slate-800 text-white">
                  {num} {num === 1 ? "Passenger" : "Passengers"}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Search Button */}
          <button
            type="submit"
            className="md:col-span-1 px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-teal-500/30 transition-all hover:scale-105 flex items-center justify-center gap-2 group text-sm"
          >
            <FaSearch className="group-hover:rotate-12 transition-transform text-sm" />
            Search
          </button>
        </div>

        {/* Popular Routes */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs text-gray-400 font-medium">Popular Routes:</span>
          {popularRoutes.map((route, index) => (
            <button
              key={index}
              type="button"
              onClick={() => {
                setFrom(route.from);
                setTo(route.to);
              }}
              className="px-3 py-1 text-xs bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-gray-300 hover:text-white transition-all"
            >
              {route.from} → {route.to}
            </button>
          ))}
        </div>
      </form>
    </div>
  );
};

export default SearchForm;