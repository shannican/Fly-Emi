export const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const formatTime = (time) => {
  return new Date(`2000-01-01T${time}`).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

export const formatPrice = (price) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(price);
};

export const calculateEMI = (amount, months, interestRate = 0) => {
  const principal = amount;
  const rate = interestRate / 100 / 12;
  const n = months;
  
  if (interestRate === 0) {
    return Math.round(principal / n);
  }
  
  const emi = principal * rate * Math.pow(1 + rate, n) / (Math.pow(1 + rate, n) - 1);
  return Math.round(emi);
};

export const calculateTotalWithInterest = (amount, months, interestRate) => {
  const emi = calculateEMI(amount, months, interestRate);
  return emi * months;
};

export const generateBookingReference = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let reference = "FLY-";
  for (let i = 0; i < 6; i++) {
    reference += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return reference;
};

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  const re = /^[0-9]{10}$/;
  return re.test(phone);
};

export const getDuration = (departureTime, arrivalTime) => {
  const dep = new Date(`2000-01-01T${departureTime}`);
  const arr = new Date(`2000-01-01T${arrivalTime}`);
  const diff = arr - dep;
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  return `${hours}h ${minutes}m`;
};

export const getStatusColor = (status) => {
  const colors = {
    confirmed: "text-green-400 bg-green-500/10 border-green-500/20",
    pending: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
    cancelled: "text-red-400 bg-red-500/10 border-red-500/20",
    completed: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  };
  return colors[status.toLowerCase()] || "text-gray-400 bg-white/5 border-white/10";
};