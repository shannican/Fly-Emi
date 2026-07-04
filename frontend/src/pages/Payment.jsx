import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaCreditCard, FaPaypal, FaGooglePay, FaApplePay } from "react-icons/fa";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { flight, passengers, selectedPlan } = location.state || {};

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardDetails, setCardDetails] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
  });

  const handlePayment = (e) => {
    e.preventDefault();
    // Simulate payment processing
    setTimeout(() => {
      navigate("/booking-success", {
        state: { flight, passengers, selectedPlan }
      });
    }, 1500);
  };

  if (!flight) {
    navigate("/");
    return null;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold mb-6">Payment</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Payment Form */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-4">Payment Method</h2>

          <div className="space-y-3 mb-6">
            {[
              { id: "card", label: "Credit/Debit Card", icon: FaCreditCard },
              { id: "paypal", label: "PayPal", icon: FaPaypal },
              { id: "googlepay", label: "Google Pay", icon: FaGooglePay },
              { id: "applepay", label: "Apple Pay", icon: FaApplePay },
            ].map((method) => (
              <button
                key={method.id}
                type="button"
                onClick={() => setPaymentMethod(method.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                  paymentMethod === method.id
                    ? "bg-teal-500/10 border-2 border-teal-500"
                    : "bg-white/5 border border-white/10 hover:bg-white/10"
                }`}
              >
                <method.icon className={paymentMethod === method.id ? "text-teal-400" : "text-gray-400"} />
                <span className={paymentMethod === method.id ? "text-white" : "text-gray-300"}>
                  {method.label}
                </span>
              </button>
            ))}
          </div>

          {paymentMethod === "card" && (
            <form onSubmit={handlePayment} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">
                  Card Number *
                </label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={cardDetails.number}
                  onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:border-teal-500/50 focus:ring-2 focus:ring-teal-500/20 transition-all"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">
                    Expiry Date *
                  </label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={cardDetails.expiry}
                    onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:border-teal-500/50 focus:ring-2 focus:ring-teal-500/20 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">
                    CVV *
                  </label>
                  <input
                    type="password"
                    placeholder="***"
                    maxLength="3"
                    value={cardDetails.cvv}
                    onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:border-teal-500/50 focus:ring-2 focus:ring-teal-500/20 transition-all"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">
                  Name on Card *
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={cardDetails.name}
                  onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:border-teal-500/50 focus:ring-2 focus:ring-teal-500/20 transition-all"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-teal-500/30 transition-all hover:scale-105"
              >
                Pay ₹{selectedPlan?.totalAmount || flight.price}
              </button>
            </form>
          )}
        </div>

        {/* Order Summary */}
        <div className="glass rounded-2xl p-6 h-fit">
          <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Flight</span>
              <span>{flight.airline}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Route</span>
              <span>{flight.from} → {flight.to}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Passengers</span>
              <span>{passengers?.length || 1}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Plan</span>
              <span>{selectedPlan?.label || "Standard"}</span>
            </div>
            <div className="border-t border-white/10 pt-3">
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span className="text-2xl text-teal-400">
                  ₹{selectedPlan?.totalAmount || flight.price}
                </span>
              </div>
              {selectedPlan?.interest === 0 && (
                <p className="text-xs text-green-400 mt-1">No Cost EMI</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;