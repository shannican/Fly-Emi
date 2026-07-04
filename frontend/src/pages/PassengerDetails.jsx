import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const PassengerDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const flight = location.state?.flight || {};

  const [passengers, setPassengers] = useState([
    { id: 1, name: "", age: "", gender: "male" }
  ]);

  const addPassenger = () => {
    setPassengers([
      ...passengers,
      { id: passengers.length + 1, name: "", age: "", gender: "male" }
    ]);
  };

  const removePassenger = (id) => {
    if (passengers.length > 1) {
      setPassengers(passengers.filter(p => p.id !== id));
    }
  };

  const updatePassenger = (id, field, value) => {
    setPassengers(passengers.map(p =>
      p.id === id ? { ...p, [field]: value } : p
    ));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/emi-selection", { state: { flight, passengers } });
  };

  return (
    <div className="max-w-[1050px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold mb-6">Passenger Details</h1>

      <div className="glass rounded-2xl p-6 md:p-8">
        <form onSubmit={handleSubmit}>
          {passengers.map((passenger, index) => (
            <div key={passenger.id} className="mb-6 p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Passenger {index + 1}</h3>
                {passengers.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removePassenger(passenger.id)}
                    className="text-sm text-red-400 hover:text-red-300 transition-colors"
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={passenger.name}
                    onChange={(e) => updatePassenger(passenger.id, "name", e.target.value)}
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:border-teal-500/50 focus:ring-2 focus:ring-teal-500/20 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">
                    Age *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="120"
                    value={passenger.age}
                    onChange={(e) => updatePassenger(passenger.id, "age", e.target.value)}
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:border-teal-500/50 focus:ring-2 focus:ring-teal-500/20 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">
                    Gender *
                  </label>
                  <select
                    value={passenger.gender}
                    onChange={(e) => updatePassenger(passenger.id, "gender", e.target.value)}
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:border-teal-500/50 focus:ring-2 focus:ring-teal-500/20 transition-all"
                    required
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addPassenger}
            className="w-full py-3 glass rounded-xl text-sm font-medium hover:bg-white/10 transition-all mb-4"
          >
            + Add Another Passenger
          </button>

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-teal-500/30 transition-all hover:scale-105"
          >
            Continue to EMI Selection
          </button>
        </form>
      </div>
    </div>
  );
};

export default PassengerDetails;