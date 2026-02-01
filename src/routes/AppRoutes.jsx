import { Routes, Route } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import PrivateRoute from "./PrivateRoute";

import Signin from "../pages/Auth/SignIn/Signin";
import Signup from "../pages/Auth/SignUp/Signup";
import Verify from "../pages/Auth/Verify/Verify";
import Recover from "../pages/Auth/Recover/Recover";

import Dashboard from "../pages/Dashboard/Dashboard";
import Deliveries from "../pages/Deliveries/Deliveries";
import ViewProduct from "../pages/Products/Products";
import NewProduct from "../pages/Products/NewProduct/NewProduct";
import Profile from "../pages/Profile/Profile";
import Settings from "../pages/Settings/Settings";
import Financial from "../pages/Financial/Financial";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify" element={<Verify />} />
        <Route path="/recover-password" element={<Recover />} />
      </Route>

      <Route element={<PrivateRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/financial" element={<Financial />} />
          <Route path="/deliveries" element={<Deliveries />} />
          <Route path="/products" element={<ViewProduct />} />
          <Route path="/products/new" element={<NewProduct />} />
          <Route path="settings" element={<Settings />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Route>
    </Routes>
  );
}
