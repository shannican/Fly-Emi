import { useState } from "react";
import FlightCard from "../components/FlightCard";
import FilterSidebar from "../components/FilterSidebar";
import { FaFilter } from "react-icons/fa";

const SearchResults = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState("list");

  // Sample flight data
  const flights = [
    {
      airline: "IndiGo",
      from: "Delhi",
      to: "Mumbai",
      departure: "08:30 AM",
      arrival: "10:45 AM",
      price: 5499,
      emi: 916,
      duration: "2h 15m",
      stops: 0,
    },
    {
      airline: "Air India",
      from: "Delhi",
      to: "Goa",
      departure: "11:00 AM",
      arrival: "01:45 PM",
      price: 6299,
      emi: 1050,
      duration: "2h 45m",
      stops: 0,
    },
    {
      airline: "Akasa Air",
      from: "Mumbai",
      to: "Bangalore",
      departure: "03:15 PM",
      arrival: "05:00 PM",
      price: 4899,
      emi: 816,
      duration: "1h 45m",
      stops: 0,
    },
    {
      airline: "SpiceJet",
      from: "Delhi",
      to: "Mumbai",
      departure: "06:00 AM",
      arrival: "08:15 AM",
      price: 4599,
      emi: 766,
      duration: "2h 15m",
      stops: 0,
    },
    {
      airline: "Vistara",
      from: "Delhi",
      to: "Bangalore",
      departure: "09:30 AM",
      arrival: "12:15 PM",
      price: 7899,
      emi: 1316,
      duration: "2h 45m",
      stops: 0,
    },
  ];

  return (
    <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Filter Sidebar - Desktop */}
        <div className="hidden md:block md:w-64 lg:w-72 flex-shrink-0">
          <FilterSidebar isOpen={true} onClose={() => {}} />
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold">Search Results</h1>
              <p className="text-sm text-gray-400">Showing {flights.length} flights</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsFilterOpen(true)}
                className="md:hidden px-4 py-2 glass rounded-xl text-sm font-medium flex items-center gap-2"
              >
                <FaFilter />
                Filters
              </button>
              <div className="flex gap-1 bg-white/5 rounded-xl p-1">
                <button
                  onClick={() => setViewMode("list")}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                    viewMode === "list"
                      ? "bg-teal-500 text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  List
                </button>
                <button
                  onClick={() => setViewMode("grid")}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                    viewMode === "grid"
                      ? "bg-teal-500 text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  Grid
                </button>
              </div>
            </div>
          </div>

          {/* Flight Results */}
          <div className={viewMode === "grid" ? "grid md:grid-cols-2 gap-4" : "space-y-4"}>
            {flights.map((flight, index) => (
              <FlightCard key={index} flight={flight} />
            ))}
          </div>

          {/* Load More */}
          <div className="mt-8 text-center">
            <button className="px-8 py-3 glass rounded-xl text-sm font-medium hover:bg-white/10 transition-all">
              Load More Flights
            </button>
          </div>
        </div>
      </div>

     
    </div>
  );
};

export default SearchResults;