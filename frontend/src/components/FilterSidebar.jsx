import { useState } from "react";
import { FaFilter, FaTimes } from "react-icons/fa";

const FilterSidebar = ({ isOpen, onClose }) => {
  const [priceRange, setPriceRange] = useState([0, 20000]);
  const [selectedAirlines, setSelectedAirlines] = useState([]);
  const [selectedStops, setSelectedStops] = useState([]);

  const airlines = ["IndiGo", "Air India", "Akasa Air", "SpiceJet", "Vistara"];
  const stops = ["Non-stop", "1 Stop", "2+ Stops"];

  const toggleAirline = (airline) => {
    setSelectedAirlines(prev =>
      prev.includes(airline)
        ? prev.filter(a => a !== airline)
        : [...prev, airline]
    );
  };

  const toggleStop = (stop) => {
    setSelectedStops(prev =>
      prev.includes(stop)
        ? prev.filter(s => s !== stop)
        : [...prev, stop]
    );
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-80 bg-slate-900 border-r border-white/10 z-30 transform transition-transform duration-300 overflow-y-auto ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 md:relative md:w-64 lg:w-72`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FaFilter className="text-teal-400" />
              <h2 className="text-lg font-bold">Filters</h2>
            </div>
            <button
              onClick={onClose}
              className="md:hidden text-gray-400 hover:text-white transition-colors"
            >
              <FaTimes />
            </button>
          </div>

          {/* Price Range */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-300 mb-3">Price Range</h3>
            <div className="space-y-2">
              <input
                type="range"
                min="0"
                max="20000"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="w-full accent-teal-500"
              />
              <div className="flex justify-between text-sm text-gray-400">
                <span>₹{priceRange[0]}</span>
                <span>₹{priceRange[1]}</span>
              </div>
            </div>
          </div>

          {/* Airlines */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-300 mb-3">Airlines</h3>
            <div className="space-y-2">
              {airlines.map((airline) => (
                <label key={airline} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={selectedAirlines.includes(airline)}
                    onChange={() => toggleAirline(airline)}
                    className="w-4 h-4 rounded border-gray-600 bg-transparent accent-teal-500"
                  />
                  <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                    {airline}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Stops */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-300 mb-3">Stops</h3>
            <div className="space-y-2">
              {stops.map((stop) => (
                <label key={stop} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={selectedStops.includes(stop)}
                    onChange={() => toggleStop(stop)}
                    className="w-4 h-4 rounded border-gray-600 bg-transparent accent-teal-500"
                  />
                  <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                    {stop}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Apply Button */}
          <button
            onClick={onClose}
            className="w-full py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-teal-500/30 transition-all hover:scale-105"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </>
  );
};

export default FilterSidebar;