import { useState, useEffect, useRef } from "react";
import {
  FaPlane,
  FaCalendarAlt,
  FaUsers,
  FaSearch,
  FaMapMarkerAlt,
  FaArrowRight,
  FaTimes,
  FaHistory,
  FaStar,
  FaClock,
  FaCity,
  FaBuilding,
  FaGlobe,
  FaChevronDown,
  FaExchangeAlt,
} from "react-icons/fa";

// Mock location data
const locations = [
  {
    id: 1,
    name: "Delhi",
    code: "DEL",
    country: "India",
    type: "city",
    popular: true,
  },
  {
    id: 2,
    name: "Mumbai",
    code: "BOM",
    country: "India",
    type: "city",
    popular: true,
  },
  {
    id: 3,
    name: "Bangalore",
    code: "BLR",
    country: "India",
    type: "city",
    popular: true,
  },
  { id: 4, name: "Chennai", code: "MAA", country: "India", type: "city" },
  { id: 5, name: "Hyderabad", code: "HYD", country: "India", type: "city" },
  { id: 6, name: "Kolkata", code: "CCU", country: "India", type: "city" },
  {
    id: 7,
    name: "Goa",
    code: "GOI",
    country: "India",
    type: "city",
    popular: true,
  },
  { id: 8, name: "Jaipur", code: "JAI", country: "India", type: "city" },
  { id: 9, name: "Ahmedabad", code: "AMD", country: "India", type: "city" },
  { id: 10, name: "Pune", code: "PNQ", country: "India", type: "city" },
  {
    id: 11,
    name: "Dubai",
    code: "DXB",
    country: "UAE",
    type: "international",
    popular: true,
  },
  {
    id: 12,
    name: "Singapore",
    code: "SIN",
    country: "Singapore",
    type: "international",
    popular: true,
  },
  {
    id: 13,
    name: "Bangkok",
    code: "BKK",
    country: "Thailand",
    type: "international",
    popular: true,
  },
  { id: 14, name: "London", code: "LHR", country: "UK", type: "international" },
  {
    id: 15,
    name: "New York",
    code: "JFK",
    country: "USA",
    type: "international",
  },
];

// Popular trip suggestions
const popularTrips = [
  { from: "Delhi", to: "Mumbai", price: "₹4,999", duration: "2h 15m" },
  { from: "Delhi", to: "Goa", price: "₹5,499", duration: "2h 45m" },
  { from: "Mumbai", to: "Bangalore", price: "₹3,999", duration: "1h 45m" },
  { from: "Delhi", to: "Dubai", price: "₹15,999", duration: "3h 30m" },
  { from: "Bangalore", to: "Singapore", price: "₹12,499", duration: "4h 15m" },
  { from: "Mumbai", to: "Bangkok", price: "₹11,999", duration: "3h 45m" },
];

const SearchForm = () => {
  const [tripType, setTripType] = useState("round");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [departDate, setDepartDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);
  const [filteredFromLocations, setFilteredFromLocations] = useState(locations);
  const [filteredToLocations, setFilteredToLocations] = useState(locations);
  const [recentSearches, setRecentSearches] = useState([
    { from: "Delhi", to: "Mumbai" },
    { from: "Bangalore", to: "Goa" },
  ]);
  const [isMobile, setIsMobile] = useState(false);

  const fromRef = useRef(null);
  const toRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (fromRef.current && !fromRef.current.contains(event.target)) {
        setShowFromSuggestions(false);
      }
      if (toRef.current && !toRef.current.contains(event.target)) {
        setShowToSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleFromChange = (value) => {
    setFrom(value);
    const filtered = locations.filter(
      (loc) =>
        loc.name.toLowerCase().includes(value.toLowerCase()) ||
        loc.code.toLowerCase().includes(value.toLowerCase()) ||
        loc.country.toLowerCase().includes(value.toLowerCase()),
    );
    setFilteredFromLocations(filtered);
    setShowFromSuggestions(true);
  };

  const handleToChange = (value) => {
    setTo(value);
    const filtered = locations.filter(
      (loc) =>
        loc.name.toLowerCase().includes(value.toLowerCase()) ||
        loc.code.toLowerCase().includes(value.toLowerCase()) ||
        loc.country.toLowerCase().includes(value.toLowerCase()),
    );
    setFilteredToLocations(filtered);
    setShowToSuggestions(true);
  };

  const selectFromLocation = (location) => {
    setFrom(`${location.name} (${location.code})`);
    setShowFromSuggestions(false);
  };

  const selectToLocation = (location) => {
    setTo(`${location.name} (${location.code})`);
    setShowToSuggestions(false);
  };

  const swapLocations = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  const selectPopularTrip = (trip) => {
    setFrom(
      `${trip.from} (${locations.find((l) => l.name === trip.from)?.code || ""})`,
    );
    setTo(
      `${trip.to} (${locations.find((l) => l.name === trip.to)?.code || ""})`,
    );
  };

  const getLocationIcon = (type) => {
    if (type === "international")
      return <FaGlobe className="text-purple-400" />;
    return <FaBuilding className="text-teal-400" />;
  };

  return (
    <div className="w-full">
      {/* Trip Type Toggle - Mobile Friendly */}
      <div className="flex gap-1 sm:gap-2 mb-4 sm:mb-5 bg-white/5 rounded-xl p-1 border border-white/10 overflow-x-auto">
        {["round", "oneway", "multi"].map((type) => (
          <button
            key={type}
            onClick={() => setTripType(type)}
            className={`flex-1 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300 capitalize whitespace-nowrap ${
              tripType === type
                ? "bg-gradient-to-r from-teal-900 to-teal-700 text-white shadow-lg shadow-teal-800/25"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`}
          >
            {type === "round"
              ? "Round Trip"
              : type === "oneway"
                ? "One Way"
                : "Multi City"}
          </button>
        ))}
      </div>

      {/* Form Fields */}
      <div className="space-y-3 sm:space-y-4">
        {/* From & To - Mobile Optimized */}
        <div className="flex flex-col sm:flex-row gap-3 relative">
          {/* From Input */}
          <div className="flex-1 relative" ref={fromRef}>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-teal-400">
                <FaMapMarkerAlt className="text-xs sm:text-sm" />
              </div>
              <input
                type="text"
                placeholder="From where?"
                value={from}
                onChange={(e) => handleFromChange(e.target.value)}
                onFocus={() => setShowFromSuggestions(true)}
                className="w-full pl-9 sm:pl-10 pr-8 sm:pr-4 py-3 sm:py-3.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 text-sm sm:text-base focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 transition-all duration-300"
              />
              {from && (
                <button
                  onClick={() => {
                    setFrom("");
                    setShowFromSuggestions(false);
                  }}
                  className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  <FaTimes className="text-xs sm:text-sm" />
                </button>
              )}
            </div>

            {/* From Suggestions Dropdown - Mobile Optimized */}
            {showFromSuggestions && (
              <div
                className="absolute z-50 w-full mt-1 sm:mt-2 bg-slate-800/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl max-h-60 sm:max-h-80 overflow-y-auto"
                style={{ minWidth: isMobile ? "100%" : "300px" }}
              >
                {/* Recent Searches */}
                {!from && recentSearches.length > 0 && (
                  <div className="p-2 sm:p-3 border-b border-white/10">
                    <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                      <FaHistory className="text-teal-400" />
                      <span>Recent Searches</span>
                    </div>
                    {recentSearches.map((search, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setFrom(
                            `${search.from} (${locations.find((l) => l.name === search.from)?.code || ""})`,
                          );
                          setShowFromSuggestions(false);
                        }}
                        className="w-full text-left px-2 sm:px-3 py-1.5 sm:py-2 hover:bg-white/5 rounded-lg transition-colors flex items-center gap-3"
                      >
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-teal-500/20 flex items-center justify-center">
                          <FaHistory className="text-teal-400 text-[10px] sm:text-xs" />
                        </div>
                        <div>
                          <div className="text-xs sm:text-sm text-white">
                            {search.from}
                          </div>
                          <div className="text-[10px] sm:text-xs text-gray-400">
                            Recent search
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {/* Location List */}
                <div className="p-1 sm:p-2">
                  {filteredFromLocations.length > 0 ? (
                    filteredFromLocations.map((location) => (
                      <button
                        key={location.id}
                        onClick={() => selectFromLocation(location)}
                        className="w-full text-left px-2 sm:px-3 py-1.5 sm:py-2 hover:bg-white/5 rounded-lg transition-colors flex items-center gap-2 sm:gap-3 group"
                      >
                        <div
                          className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ${location.popular ? "bg-teal-500/20" : "bg-white/5"} group-hover:scale-110 transition-transform flex-shrink-0`}
                        >
                          {getLocationIcon(location.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
                            <span className="text-xs sm:text-sm text-white font-medium">
                              {location.name}
                            </span>
                            <span className="text-[10px] sm:text-xs text-gray-400">
                              {location.code}
                            </span>
                            {location.popular && (
                              <span className="text-[8px] sm:text-[10px] bg-teal-500/20 text-teal-400 px-1.5 sm:px-2 py-0.5 rounded-full">
                                Popular
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] sm:text-xs text-gray-400">
                            {location.country}
                          </div>
                        </div>
                        {location.type === "international" && (
                          <span className="text-[8px] sm:text-[10px] bg-purple-500/20 text-purple-400 px-1.5 sm:px-2 py-0.5 rounded-full flex-shrink-0">
                            Intl
                          </span>
                        )}
                      </button>
                    ))
                  ) : (
                    <div className="text-center py-6 sm:py-8 text-gray-400">
                      <FaPlane className="text-xl sm:text-2xl mx-auto mb-2 opacity-50" />
                      <p className="text-xs sm:text-sm">No locations found</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Swap Button - Mobile Optimized */}
          <div
            className={`flex ${isMobile ? "justify-center" : "items-center justify-center"} relative z-10 ${isMobile ? "-my-1" : "-mx-2"}`}
          >
            <button
              onClick={swapLocations}
              className={`${isMobile ? "w-8 h-8" : "w-10 h-10"} rounded-full bg-gradient-to-r from-teal-900 to-teal-700 text-white flex items-center justify-center shadow-lg shadow-teal-800/30 hover:scale-110 transition-transform duration-300 flex-shrink-0`}
            >
              {isMobile ? (
                <FaExchangeAlt className="text-xs" />
              ) : (
                <FaArrowRight className="text-sm" />
              )}
            </button>
          </div>

          {/* To Input */}
          <div className="flex-1 relative" ref={toRef}>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400">
                <FaMapMarkerAlt className="text-xs sm:text-sm" />
              </div>
              <input
                type="text"
                placeholder="Where to?"
                value={to}
                onChange={(e) => handleToChange(e.target.value)}
                onFocus={() => setShowToSuggestions(true)}
                className="w-full pl-9 sm:pl-10 pr-8 sm:pr-4 py-3 sm:py-3.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 text-sm sm:text-base focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 transition-all duration-300"
              />
              {to && (
                <button
                  onClick={() => {
                    setTo("");
                    setShowToSuggestions(false);
                  }}
                  className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  <FaTimes className="text-xs sm:text-sm" />
                </button>
              )}
            </div>

            {/* To Suggestions Dropdown - Mobile Optimized */}
            {showToSuggestions && (
              <div
                className="absolute z-50 w-full mt-1 sm:mt-2 bg-slate-800/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl max-h-60 sm:max-h-80 overflow-y-auto"
                style={{ minWidth: isMobile ? "100%" : "300px" }}
              >
                <div className="p-1 sm:p-2">
                  {filteredToLocations.length > 0 ? (
                    filteredToLocations.map((location) => (
                      <button
                        key={location.id}
                        onClick={() => selectToLocation(location)}
                        className="w-full text-left px-2 sm:px-3 py-1.5 sm:py-2 hover:bg-white/5 rounded-lg transition-colors flex items-center gap-2 sm:gap-3 group"
                      >
                        <div
                          className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ${location.popular ? "bg-cyan-500/20" : "bg-white/5"} group-hover:scale-110 transition-transform flex-shrink-0`}
                        >
                          {getLocationIcon(location.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
                            <span className="text-xs sm:text-sm text-white font-medium">
                              {location.name}
                            </span>
                            <span className="text-[10px] sm:text-xs text-gray-400">
                              {location.code}
                            </span>
                            {location.popular && (
                              <span className="text-[8px] sm:text-[10px] bg-cyan-500/20 text-cyan-400 px-1.5 sm:px-2 py-0.5 rounded-full">
                                Popular
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] sm:text-xs text-gray-400">
                            {location.country}
                          </div>
                        </div>
                        {location.type === "international" && (
                          <span className="text-[8px] sm:text-[10px] bg-purple-500/20 text-purple-400 px-1.5 sm:px-2 py-0.5 rounded-full flex-shrink-0">
                            Intl
                          </span>
                        )}
                      </button>
                    ))
                  ) : (
                    <div className="text-center py-6 sm:py-8 text-gray-400">
                      <FaPlane className="text-xl sm:text-2xl mx-auto mb-2 opacity-50" />
                      <p className="text-xs sm:text-sm">No locations found</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Dates - Mobile Optimized */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-teal-400">
              <FaCalendarAlt className="text-xs sm:text-sm" />
            </div>
            <input
              type="date"
              value={departDate}
              onChange={(e) => setDepartDate(e.target.value)}
              className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-3 sm:py-3.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 text-sm sm:text-base focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 transition-all duration-300"
            />
          </div>

          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400">
              <FaCalendarAlt className="text-xs sm:text-sm" />
            </div>
            <input
              type="date"
              placeholder="Return"
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-3 sm:py-3.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 text-sm sm:text-base focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 transition-all duration-300"
            />
          </div>
        </div>

        {/* Passengers & Search - Mobile Optimized */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-teal-400">
              <FaUsers className="text-xs sm:text-sm" />
            </div>
            <select
              value={passengers}
              onChange={(e) => setPassengers(Number(e.target.value))}
              className="w-full pl-9 sm:pl-10 pr-8 sm:pr-4 py-3 sm:py-3.5 bg-white/10 border border-white/20 rounded-xl text-white text-sm sm:text-base focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 transition-all duration-300 appearance-none cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <option
                  key={num}
                  value={num}
                  className="bg-slate-800 text-white"
                >
                  {num} {num === 1 ? "Passenger" : "Passengers"}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              <FaChevronDown className="text-xs sm:text-sm" />
            </div>
          </div>

          <button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 bg-gradient-to-r from-teal-900 to-teal-700 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-teal-800/30 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 flex-shrink-0 text-sm sm:text-base">
            <FaSearch className="text-xs sm:text-sm" />
            <span>Search Flights</span>
          </button>
        </div>
      </div>

{/* Popular Trips - Mobile & Desktop Optimized */}
<div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-white/10">
  <div className="flex items-center gap-2 mb-2 sm:mb-3">
    <FaStar className="text-yellow-400 text-[10px] sm:text-xs" />
    <span className="text-[10px] sm:text-xs text-gray-400 font-medium">
      POPULAR TRIPS
    </span>
  </div>
  <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-1.5 sm:gap-2 lg:gap-3">
    {popularTrips.map((trip, index) => (
      <button
        key={index}
        onClick={() => selectPopularTrip(trip)}
        className="group p-2 sm:p-2.5 lg:p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-300 border border-white/5 hover:border-teal-500/30 text-left hover:shadow-lg hover:shadow-teal-500/10"
      >
        {/* Route - Top Left */}
        <div className="flex items-center gap-1 sm:gap-1.5 lg:gap-2">
          <span className="text-[11px] sm:text-xs lg:text-sm text-white font-medium">
            {trip.from}
          </span>
          <FaArrowRight className="text-[6px] sm:text-[8px] lg:text-[10px] text-gray-500" />
          <span className="text-[11px] sm:text-xs lg:text-sm text-white font-medium">
            {trip.to}
          </span>
        </div>
        
        {/* Price and Duration - Bottom Row */}
        <div className="flex items-center justify-between mt-1.5 sm:mt-2 lg:mt-2.5">
          {/* Duration - Bottom Left */}
          <div className="flex items-center gap-1">
            <FaClock className="text-[6px] sm:text-[8px] lg:text-[10px] text-gray-500" />
            <span className="text-[8px] sm:text-[10px] lg:text-xs text-gray-400">
              {trip.duration}
            </span>
          </div>
          
          {/* Price - Bottom Right */}
          <div className="text-[9px] sm:text-[10px] lg:text-sm text-teal-400 font-medium bg-teal-500/10 px-1.5 sm:px-2 lg:px-2.5 py-0.5 rounded-lg">
            {trip.price}
          </div>
        </div>
      </button>
    ))}
  </div>
</div>
    </div>
  );
};

export default SearchForm;
