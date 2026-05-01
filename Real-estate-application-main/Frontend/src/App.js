import { BrowserRouter, Routes, Route } from "react-router-dom";

import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import PropertyDetails from "./pages/PropertyDetails";
import Wishlist from "./pages/Wishlist"; // ✅ ADD THIS
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";
import Reports from "./pages/Reports";
import AdminReviews from "./pages/AdminReviews";
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LOGIN PAGE */}
        <Route path="/" element={<Auth />} />

        {/* DASHBOARD */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* PROPERTY DETAILS */}
        <Route path="/property/:id" element={<PropertyDetails />} />

        {/* ✅ WISHLIST PAGE */}
        <Route path="/wishlist" element={<Wishlist />} />
         <Route path="/analytics" element={<Analytics />} />
         <Route path="/profile" element={<Profile />} />
         <Route path="/admin" element={<Admin />} />
         <Route path="/reports" element={<Reports />} />
         <Route path="/admin-reviews" element={<AdminReviews />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;