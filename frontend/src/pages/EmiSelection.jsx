import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import EmiCard from "../components/EmiCard";

const EmiSelection = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { flight, passengers } = location.state || { flight: {}, passengers: [] };

  const [selectedPlan, setSelectedPlan] = useState(null);

  const emiPlans = [
    {
      months: 3,
      label: "No Cost EMI",
      emiAmount: Math.round(flight.price / 3),
      totalAmount: flight.price,
      interest: 0,
    },
    {
      months: 6,
      label: "Low Interest",
      emiAmount: Math.round((flight.price * 1.05) / 6),
      totalAmount: Math.round(flight.price * 1.05),
      interest: 5,
    },
    {
      months: 12,
      label: "Flexible EMI",
      emiAmount: Math.round((flight.price * 1.12) / 12),
      totalAmount: Math.round(flight.price * 1.12),
      interest: 12,
    },
  ];

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan);
  };

  const handleProceed = () => {
    if (selectedPlan) {
      navigate("/payment", {
        state: { flight, passengers, selectedPlan }
      });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold mb-2">Choose EMI Plan</h1>
      <p className="text-gray-400 mb-6">
        Select a flexible payment plan that suits your budget
      </p>

      <div className="grid md:grid-cols-3 gap-4">
        {emiPlans.map((plan, index) => (
          <EmiCard
            key={index}
            plan={plan}
            isSelected={selectedPlan?.months === plan.months}
            onSelect={handleSelectPlan}
          />
        ))}
      </div>

      {selectedPlan && (
        <div className="mt-6 p-4 bg-gradient-to-r from-teal-500/10 to-cyan-500/10 rounded-xl border border-teal-500/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <p className="text-sm text-gray-400">Selected Plan</p>
              <p className="font-semibold">{selectedPlan.label}</p>
              <p className="text-sm text-teal-400">₹{selectedPlan.emiAmount}/month</p>
            </div>
            <button
              onClick={handleProceed}
              className="px-8 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-teal-500/30 transition-all hover:scale-105 w-full md:w-auto"
            >
              Proceed to Payment
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmiSelection;