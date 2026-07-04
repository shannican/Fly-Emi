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
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-teal-500/10 via-cyan-500/5 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-blue-500/10 via-indigo-500/5 to-transparent rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-teal-400/5 to-cyan-400/5 rounded-full blur-3xl animate-pulse" />
        </div>

        <div className="relative mx-auto w-full max-w-[1900px] px-6 md:px-10 lg:px-16 xl:px-20 py-12 md:py-0">
          <div className="text-center mb-8 md:mb-12 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-teal-500/10 border border-teal-500/20 rounded-full mb-4 md:mb-6 animate-pulse-slow">
              <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-teal-400 rounded-full animate-pulse" />
              <span className="text-xs md:text-sm text-teal-400 font-medium">Travel Now, Pay Later</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 md:mb-3 leading-tight">
              <span className="text-white">Book Flights with</span>
              <br />
              <span className="gradient-text">Easy EMI</span>
            </h1>

            <p className="text-base md:text-xl text-gray-400 max-w-2xl mx-auto px-4">
              Experience the freedom of travel with flexible payment options.
              Start your journey today with just a few clicks.
            </p>
          </div>

          <div className="animate-fade-in-up animation-delay-200">
            <SearchForm />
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

      {/* Popular Flights */}
      <section className="section-padding">
        <div className="max-w-[1450px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-4xl font-bold mb-2">
                Popular <span className="gradient-text">Flights</span>
              </h2>
              <p className="text-gray-400">Most booked routes this month</p>
            </div>
            <button className="px-6 py-2.5 glass rounded-xl text-sm font-medium hover:bg-white/10 transition-all">
              View All →
            </button>
          </div>

          <div className="space-y-4">
            {flights.map((flight, index) => (
              <div
                key={index}
                className="animate-fade-in-right"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <FlightCard flight={flight} />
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
    </>
  );
};

export default Home;