import { FaCheckCircle } from "react-icons/fa";

const EmiCard = ({ plan, isSelected, onSelect }) => {
  const { months, emiAmount, totalAmount, interest, label } = plan;

  return (
    <div
      onClick={() => onSelect(plan)}
      className={`glass rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:scale-105 ${
        isSelected
          ? "border-2 border-teal-500 shadow-glow"
          : "border border-white/10 hover:border-teal-500/50"
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-2xl font-bold">{months} Months</h3>
          <p className="text-sm text-gray-400">{label}</p>
        </div>
        {isSelected && (
          <FaCheckCircle className="text-teal-400 text-xl" />
        )}
      </div>

      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-gray-400">EMI Amount</span>
          <span className="font-semibold">₹{emiAmount}/mo</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">Total Amount</span>
          <span className="font-semibold">₹{totalAmount}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">Interest</span>
          <span className={interest === 0 ? "text-green-400" : "text-yellow-400"}>
            {interest === 0 ? "No Cost EMI" : `${interest}%`}
          </span>
        </div>
      </div>

      <button
        className={`w-full mt-4 py-2.5 rounded-xl font-medium transition-all ${
          isSelected
            ? "bg-gradient-to-r from-teal-500 to-cyan-500 text-white"
            : "bg-white/5 text-gray-300 hover:bg-white/10"
        }`}
      >
        {isSelected ? "Selected" : "Select Plan"}
      </button>
    </div>
  );
};

export default EmiCard;