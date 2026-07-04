import SearchForm from "../components/SearchForm";
import FlightCard from "../components/FlightCard";
import { FaShieldAlt, FaClock, FaCreditCard, FaPlane } from "react-icons/fa";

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
];

const features = [
  {
    icon: FaCreditCard,
    title: "No Cost EMI",
    description: "Pay in easy installments with 0% interest",
    color: "from-teal-500 to-cyan-500",
  },
  {
    icon: FaShieldAlt,
    title: "Secure Booking",
    description: "100% secure payments with industry-grade encryption",
    color: "from-blue-500 to-indigo-500",
  },
  {
    icon: FaClock,
    title: "24/7 Support",
    description: "Round-the-clock assistance for all your travel needs",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: FaPlane,
    title: "Best Prices",
    description: "Exclusive deals and competitive rates on every booking",
    color: "from-orange-500 to-red-500",
  },
];

const emiPlans = [
  { months: 3, label: "3 Months", description: "No Cost EMI", color: "teal" },
  { months: 6, label: "6 Months", description: "Low Interest EMI", color: "blue" },
  { months: 12, label: "12 Months", description: "Flexible Payments", color: "purple" },
];

const Home = () => {
  return (
    <>
      {/* Hero Section - Split Layout */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-teal-800/2 via-teal-500/5 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-blue-800/10 via-indigo-800/5 to-transparent rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-teal-900/5 to-teal-400/5 rounded-full blur-3xl animate-pulse" />
        </div>

        <div className="relative w-full max-w-[1900px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 py-12 md:py-0">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-6 md:space-y-8 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-teal-500/10 border border-teal-500/20 rounded-full animate-pulse-slow">
                <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-teal-400 rounded-full animate-pulse" />
                <span className="text-xs md:text-sm text-teal-400 font-medium">Travel Now, Pay Later</span>
              </div>

              <div className="space-y-4">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  <span className="text-white">Book Flights with</span>
                  <br />
                  <span className="gradient-text">Easy EMI</span>
                </h1>

                <p className="text-base md:text-lg lg:text-xl text-gray-400 max-w-xl leading-relaxed">
                  Experience the freedom of travel with flexible payment options.
                  Start your journey today with just a few clicks.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="flex flex-wrap gap-6 pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-teal-500/20 flex items-center justify-center">
                    <FaPlane className="text-teal-400 text-sm" />
                  </div>
                  <div>
                    <div className="text-white font-bold">50+</div>
                    <div className="text-xs text-gray-400">Airlines</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <FaCreditCard className="text-blue-400 text-sm" />
                  </div>
                  <div>
                    <div className="text-white font-bold">0%</div>
                    <div className="text-xs text-gray-400">Interest EMI</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                    <FaClock className="text-purple-400 text-sm" />
                  </div>
                  <div>
                    <div className="text-white font-bold">24/7</div>
                    <div className="text-xs text-gray-400">Support</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Search Form */}
            <div className="animate-fade-in-up animation-delay-200 lg:pl-8">
              <div className="glass rounded-2xl p-6 md:p-8 backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-1 h-6 bg-gradient-to-b from-teal-400 to-cyan-400 rounded-full" />
                  <h3 className="text-lg font-semibold text-white">Find Your Flight</h3>
                </div>
                <SearchForm />
              </div>
            </div>
          </div>
        </div>
      </section>



     {/* Popular Flights - Modern Design */}
<section className="section-padding relative overflow-hidden">
  {/* Background Effects */}
  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-teal-500/5 to-transparent" />
  <div className="absolute -top-40 -right-40 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl" />
  <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl" />
  
  <div className="relative max-w-[1450px] mx-auto px-4 sm:px-6 lg:px-8">
    {/* Section Header */}
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="w-1 h-6 bg-gradient-to-b from-teal-400 to-cyan-400 rounded-full" />
          <span className="text-xs font-medium text-teal-400 tracking-wider uppercase">Best Deals</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
          Popular <span className="gradient-text">Flights</span>
        </h2>
        <p className="text-gray-400 text-sm sm:text-base mt-2">
          Most booked routes this month with exclusive EMI offers
        </p>
      </div>
      <button className="group px-5 sm:px-7 py-2.5 sm:py-3 glass rounded-xl text-sm font-medium hover:bg-white/10 transition-all flex items-center gap-2 border border-white/10 hover:border-teal-500/30">
        <span>View All</span>
        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </button>
    </div>

    {/* Flight Cards Grid */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6">
      {flights.map((flight, index) => (
        <div
          key={index}
          className="group animate-fade-in-up"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-teal-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-teal-500/10 overflow-hidden">
            
            {/* Card Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 via-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/5 group-hover:via-teal-500/5 group-hover:to-cyan-500/5 transition-all duration-500" />
            
            {/* Card Content */}
            <div className="relative p-5 sm:p-6 lg:p-8">
              {/* Top Row - Airline & Price */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  {/* Airline Icon */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500/20 to-cyan-500/20 flex items-center justify-center border border-white/10 group-hover:border-teal-500/30 transition-all">
                    <FaPlane className="text-teal-400 text-lg" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-base sm:text-lg">
                      {flight.airline}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <span>Flight • {flight.stops === 0 ? 'Direct' : `${flight.stops} Stop`}</span>
                      <span className="w-1 h-1 bg-gray-600 rounded-full" />
                      <span>{flight.duration}</span>
                    </div>
                  </div>
                </div>
                
                {/* Price with EMI */}
                <div className="text-right">
                  <div className="text-xl sm:text-2xl font-bold text-white">
                    ₹{flight.price.toLocaleString()}
                  </div>
                  <div className="text-xs text-teal-400 font-medium">
                    or ₹{flight.emi}/month
                  </div>
                </div>
              </div>

              {/* Route Details */}
              <div className="flex items-center justify-between py-4 px-4 sm:px-6 bg-white/5 rounded-xl border border-white/5 group-hover:border-teal-500/20 transition-all">
                {/* From */}
                <div className="text-center flex-1">
                  <div className="text-xs text-gray-400 mb-1">From</div>
                  <div className="text-white font-semibold text-base sm:text-lg">
                    {flight.from}
                  </div>
                  <div className="text-xs text-gray-500">{flight.departure}</div>
                </div>

                {/* Flight Path */}
                <div className="flex flex-col items-center px-3 sm:px-4 flex-1">
                  <div className="relative w-full flex items-center">
                    <div className="flex-1 h-0.5 bg-gradient-to-r from-teal-500/50 via-cyan-500/50 to-teal-500/50" />
                    <div className="absolute left-1/2 -translate-x-1/2 w-3 h-3 bg-teal-500 rounded-full border-2 border-slate-900 shadow-lg shadow-teal-500/30" />
                    <div className="absolute left-1/2 -translate-x-1/2 top-4 text-[10px] text-gray-400 whitespace-nowrap">
                      {flight.duration}
                    </div>
                  </div>
                </div>

                {/* To */}
                <div className="text-center flex-1">
                  <div className="text-xs text-gray-400 mb-1">To</div>
                  <div className="text-white font-semibold text-base sm:text-lg">
                    {flight.to}
                  </div>
                  <div className="text-xs text-gray-500">{flight.arrival}</div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <FaCreditCard className="text-teal-400" />
                  <span>No Cost EMI Available</span>
                </div>
                <button className="px-4 sm:px-6 py-2 bg-gradient-to-r from-teal-900 to-teal-700 text-white text-sm font-medium rounded-xl hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-teal-500/25 flex items-center gap-2">
                  <span>Book Now</span>
                  <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* EMI Plans Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-cyan-500/5 to-blue-500/5" />
        <div className="relative max-w-[1450px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Travel Now, <span className="gradient-text">Pay Later</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Choose flexible EMI plans that suit your budget
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {emiPlans.map((plan, index) => {
              const colors = {
                teal: "from-teal-500 to-cyan-500",
                blue: "from-blue-500 to-indigo-500",
                purple: "from-purple-500 to-pink-500",
              };
              const glowColors = {
                teal: "shadow-teal-500/25",
                blue: "shadow-blue-500/25",
                purple: "shadow-purple-500/25",
              };

              return (
                <div
                  key={index}
                  className="glass rounded-2xl p-8 text-center hover:shadow-glow transition-all duration-300 hover:scale-105 group relative overflow-hidden animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${colors[plan.color]} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                  <div className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-r ${colors[plan.color]} flex items-center justify-center mb-4 shadow-lg ${glowColors[plan.color]}`}>
                    <span className="text-2xl font-bold text-white">{plan.months}M</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{plan.label}</h3>
                  <p className="text-gray-400">{plan.description}</p>
                  <button className="mt-6 px-6 py-2.5 glass rounded-xl text-sm font-medium hover:bg-white/10 transition-all w-full">
                    Choose Plan
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

            {/* Features Section */}
      <section className="section-padding relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-teal-500/5 to-transparent" />
        <div className="relative max-w-[1450px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Why Choose <span className="gradient-text">FlyEMI</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              We make travel accessible with features designed for your convenience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass rounded-2xl p-6 text-center hover:shadow-glow transition-all duration-300 hover:scale-105 group animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-14 h-14 mx-auto rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="text-2xl text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;