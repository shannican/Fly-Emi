import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import SearchResults from "../pages/SearchResults";
import FlightDetails from "../pages/FlightDetails";
import PassengerDetails from "../pages/PassengerDetails";
import EmiSelection from "../pages/EmiSelection";
import Payment from "../pages/Payment";
import BookingSuccess from "../pages/BookingSuccess";
import MyBookings from "../pages/MyBookings";
import Login from "../pages/Login";
import Register from "../pages/Register";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="search" element={<SearchResults />} />
        <Route path="flight-details/:id" element={<FlightDetails />} />
        <Route path="passenger-details" element={<PassengerDetails />} />
        <Route path="emi-selection" element={<EmiSelection />} />
        <Route path="payment" element={<Payment />} />
        <Route path="booking-success" element={<BookingSuccess />} />
        <Route path="bookings" element={<MyBookings />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
};

export default AppRoutes;