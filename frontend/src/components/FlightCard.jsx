import { Link } from "react-router-dom";
import { FaPlane, FaArrowRight } from "react-icons/fa";

const FlightCard = ({ flight }) => {
  const { airline, from, to, departure, arrival, price, emi, duration, stops } = flight;

  return (
    <div className="glass rounded-2xl p-6 hover:shadow-glow transition-all duration-300 hover:scale-[1.02] group">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Airline & Route */}
        <div className="flex items-center gap-4 md:w-1/3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-teal-500/20 to-cyan-500/20 flex items-center justify-center flex-shrink-0">
            <FaPlane className="text-teal-400 text-xl" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">{airline}</h3>
            <p className="text-sm text-gray-400">{stops === 0 ? "Direct" : `${stops} Stop`}</p>
          </div>
        </div>

        {/* Route Details */}
        <div className="flex items-center justify-center gap-4 md:w-1/3">
          <div className="text-center">
            <p className="text-sm text-gray-400">{from}</p>
            <p className="font-semibold">{departure}</p>
          </div>
          <div className="flex flex-col items-center px-2">
            <div className="flex items-center gap-2 text-gray-400">
              <span className="text-xs">{duration}</span>
              <FaArrowRight className="text-teal-400 size-3" />
            </div>
            <div className="w-16 h-[2px] mt-2 bg-gradient-to-r from-teal-500/50 to-cyan-500/50 rounded-full relative">
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-teal-400 rounded-full" />
            </div>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-400">{to}</p>
            <p className="font-semibold">{arrival}</p>
          </div>
        </div>

        {/* Price & Action */}
        <div className="flex items-center justify-between md:justify-end gap-6 md:w-1/3">
          <div className="text-right">
            <p className="text-2xl font-bold text-white">
              ₹{price.toLocaleString()}
            </p>
            <p className="text-sm text-teal-400">
              EMI ₹{emi}/mo
            </p>
          </div>
          <Link
            to={`/flight-details/${encodeURIComponent(JSON.stringify(flight))}`}
            className="px-6 py-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-teal-500/30 transition-all hover:scale-105 whitespace-nowrap"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FlightCard;