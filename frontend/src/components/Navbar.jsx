import { Link, useLocation } from "react-router-dom";
import { FaPlaneDeparture, FaBars, FaTimes } from "react-icons/fa";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/search", label: "Flights" },
    { path: "/bookings", label: "My Bookings" },
  ];

  const isActive = (path) => location.pathname === path;

  // Handle scroll hide/show
  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;
      
      // If scrolling down and past 100px, hide navbar
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } 
      // If scrolling up, show navbar
      else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }
      // If at top, show navbar
      else if (currentScrollY <= 100) {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", controlNavbar);

    // Cleanup
    return () => {
      window.removeEventListener("scroll", controlNavbar);
    };
  }, [lastScrollY]);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 glass border-b border-white/10 transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* Main Container */}
      <div className="max-w-[1450px] mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between h-15">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-teal-900 to-teal-500 flex items-center justify-center shadow-lg">
              <FaPlaneDeparture className="text-white text-xl" />
            </div>

            <h1 className="text-3xl font-bold">
              <span className="text-white">Fly</span>
              <span className="text-cyan-400">EMI</span>
            </h1>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative text-sm font-medium transition ${
                  isActive(link.path)
                    ? "text-cyan-400"
                    : "text-white hover:text-cyan-400"
                }`}
              >
                {link.label}

                {isActive(link.path) && (
                  <span className="absolute left-0 -bottom-2 w-full h-0.5 bg-cyan-400 rounded-full"></span>
                )}
              </Link>
            ))}
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <Link
              to="/login"
              className="text-white hover:text-cyan-400 transition"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="sm:px-6 py-2.5 rounded-xl bg-gradient-to-r from-teal-900 to-teal-700 text-white font-medium hover:scale-105 transition"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white text-2xl"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-white/10 glass">
          <div className="px-6 py-5 space-y-4">

            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block ${
                  isActive(link.path)
                    ? "text-cyan-400"
                    : "text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <hr className="border-white/10" />

            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="block text-white"
            >
              Login
            </Link>

            <Link
              to="/register"
              onClick={() => setIsOpen(false)}
              className="block text-center bg-gradient-to-r from-teal-900 to-teal-700 py-3 rounded-xl text-white"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;