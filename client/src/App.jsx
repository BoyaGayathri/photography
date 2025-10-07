// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import CategoryList from "./pages/CategoryList";
// import SubCategoryList from "./pages/SubCategoryList";
// import SideBar from "./components/layout/SideBar";
// import { Folder } from "lucide-react";
// import LoginForm  from "./components/LoginForm";
// import RegisterPage from "./pages/Registerpage";
// import RegisterStepTwoModal from "./components/RegisterStepTwoModal";
// import RegisterStepOne from "./components/RegisterStepOne";
// import ProductManager from "./pages/ProductManager";
// import OrderItemManager from "./pages/OrderItemManager";
// import OrderManager from "./pages/OrderManager";
// import RentalOrderItemManager from "./pages/RentalOrderItemManager";
// import RentalOrderManager from "./pages/RentalOrderManager";
// import RentOptionManager from "./pages/RentOptionManager";
// import PaymentManager from "./pages/PaymentManager";
// import BuyOptionManager from "./pages/BuyOptionManager";
// import VariantManager from "./pages/VariantManager";

// function App() {
//   // Define only the relevant navItems for this simplified layout
//   const navItems = [
//     {
//       section: "Categories",
//       links: [
//         { to: "/categories/main", label: "Main Categories", icon: Folder },
//         { to: "/categories/sub", label: "Sub Categories", icon: Folder },
//       ],
//     },
//   ];

//   return (
//     <Router>
//       <SideBar customNavItems={navItems}>
//         <Routes>
//           <Route path="/" element={<RegisterPage />} />
//           <Route path="/login" element={<LoginForm />} />
//           <Route path="/RegisterStepOne" element={<RegisterStepOne />} />
//           <Route
//             path="/RegisterStepTwoModal"
//             element={<RegisterStepTwoModal />}
//           />
//           <Route path="/categories/main" element={<CategoryList />} />
//           <Route path="/categories/sub" element={<SubCategoryList />} />
//           <Route path="/products" element={<ProductManager />} />
//           <Route path="/order_items" element={< OrderItemManager />} />
//           <Route path="/orders_purchase" element={< OrderManager  />} />
//           <Route path="/rental_order_items" element={< RentalOrderItemManager />} />
//           <Route path="/rental_orders" element={< RentalOrderManager />} />
//           <Route path="/rentoption-manager" element={<RentOptionManager/>} />
//           <Route path="/payments" element={<PaymentManager/>} />
//           <Route path="/buyoption-manager" element={<BuyOptionManager/>} />
//           <Route path="/product_variants" element={<VariantManager/>} />


//           {/* <Route path="/verify-email" element={<VerifyEmail />} /> */}
//           {/* <Route path="/forgot-password" element={<ForgotPassword />} />
//           <Route path="/reset-password/:token" element={<ResetPassword />} /> */}
//         </Routes>
//       </SideBar>
//     </Router>
//   );
// }

// export default App;

// import { Navigate } from "react-router-dom";

// <Routes>
//   <Route path="/" element={<Navigate to="/login" replace />} />
//   <Route path="/register" element={<Register />} />
//   <Route path="/login" element={<Login />} />
//   <Route path="/admin/dashboard" element={<Dashboard />} />
//   <Route path="/admin/bookings" element={<Bookings />} />
//   <Route path="/admin/available-dates" element={<AvailableDates />} />
// </Routes>


// src/App.jsx
// import React from "react";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import Register from "./pages/Register";
// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
// import Bookings from "./pages/Bookings";
// import AvailableDates from "./pages/AvailableDates";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Redirect root "/" to login page */}
//         <Route path="/" element={<Navigate to="/login" replace />} />

//         {/* Auth pages */}
//         <Route path="/register" element={<Register />} />
//         <Route path="/login" element={<Login />} />

//         {/* Admin pages */}
//         <Route path="/admin/dashboard" element={<Dashboard />} />
//         <Route path="/admin/bookings" element={<Bookings />} />
//         <Route path="/admin/available-dates" element={<AvailableDates />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;

import React from "react";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Bookings from "./pages/Bookings";
import AvailableDates from "./pages/AvailableDates";

function App() {
  return (
    <HashRouter>
      <Routes>
        {/* Redirect root "/" to login page */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Auth pages */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Admin pages */}
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/bookings" element={<Bookings />} />
        <Route path="/admin/available-dates" element={<AvailableDates />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
