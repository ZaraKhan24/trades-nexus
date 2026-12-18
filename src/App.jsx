import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Context Providers
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { NotificationProvider } from "./context/NotificationContext";

// Layouts
import MainLayout from "./components/layout/MainLayout";
import DashboardLayout from "./components/layout/DashboardLayout";
import ScrollToTop from "./components/common/ScrollToTop";

// Auth Pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";

// Public Pages
import Home from "./pages/public/Home";
import Properties from "./pages/public/Properties";
import PropertyDetails from "./pages/public/PropertyDetails";
import Services from "./pages/public/Services";
import Agents from "./pages/public/Agents";
import Blog from "./pages/public/Blog";
import About from "./pages/public/About";
import Contact from "./pages/public/Contact";
import Unauthorized from "./pages/public/Unauthorized";
import NotFound from "./pages/public/NotFound";

// Public Page Stylesheets
import "./styles/pages-styles/p-public/p-home.css";
import "./styles/pages-styles/p-public/p-properties.css";
import "./styles/pages-styles/p-public/p-services.css";
import "./styles/pages-styles/p-public/p-agents.css";
import "./styles/pages-styles/p-public/p-blog.css";
import "./styles/pages-styles/p-public/p-about.css";
import "./styles/pages-styles/p-public/p-contact.css";

// Buyer Pages
import BuyerDashboard from "./pages/buyer/BuyerDashboard";
import MyFavorites from "./pages/buyer/MyFavorites";
import MyInquiries from "./pages/buyer/MyInquiries";
import MyReviews from "./pages/buyer/MyReviews";
import BuyerProfile from "./pages/buyer/BuyerProfile";

// Seller Pages
import SellerDashboard from "./pages/seller/SellerDashboard";
import MyProperties from "./pages/seller/MyProperties";
import AddProperty from "./pages/seller/AddProperty";
import EditProperty from "./pages/seller/EditProperty";
import SellerInquiries from "./pages/seller/SellerInquiries";
import SellerProfile from "./pages/seller/SellerProfile";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageProperties from "./pages/admin/ManageProperties";
import PendingProperties from "./pages/admin/PendingProperties";
import ManageInquiries from "./pages/admin/ManageInquiries";
import ManageReviews from "./pages/admin/ManageReviews";
import AdminProfile from "./pages/admin/AdminProfile";

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NotificationProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              {/* Auth Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />

              {/* Public Website Routes */}
              <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/properties" element={<Properties />} />
                <Route path="/properties/:id" element={<PropertyDetails />} />
                <Route path="/services" element={<Services />} />
                <Route path="/agents" element={<Agents />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/unauthorized" element={<Unauthorized />} />
                <Route path="*" element={<NotFound />} />
              </Route>

              {/* Buyer Dashboard Routes */}
              <Route path="/buyer" element={<DashboardLayout />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<BuyerDashboard />} />
                <Route path="favorites" element={<MyFavorites />} />
                <Route path="inquiries" element={<MyInquiries />} />
                <Route path="reviews" element={<MyReviews />} />
                <Route path="profile" element={<BuyerProfile />} />
              </Route>

              {/* Seller Dashboard Routes */}
              <Route path="/seller" element={<DashboardLayout />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<SellerDashboard />} />
                <Route path="properties" element={<MyProperties />} />
                <Route path="add-property" element={<AddProperty />} />
                <Route path="edit-property/:id" element={<EditProperty />} />
                <Route path="inquiries" element={<SellerInquiries />} />
                <Route path="profile" element={<SellerProfile />} />
              </Route>

              {/* Admin Dashboard Routes */}
              <Route path="/admin" element={<DashboardLayout />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="users" element={<ManageUsers />} />
                <Route path="properties" element={<ManageProperties />} />
                <Route path="pending-properties" element={<PendingProperties />} />
                <Route path="inquiries" element={<ManageInquiries />} />
                <Route path="reviews" element={<ManageReviews />} />
                <Route path="profile" element={<AdminProfile />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}