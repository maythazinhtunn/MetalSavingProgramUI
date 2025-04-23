// src/route.tsx
import { Route, Routes, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import UserManagement from "./pages/UserManagement";
import PriceManagent from "./pages/PriceManagent";
import TransactionsManagement from "./pages/TransactionsManagement";
import StorageFee from "./pages/StorageFee";
import AutoSave from "./pages/AutoSave";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import PrivateRoute from "./components/PrivateRoute";
import LoginScreen from "./pages/auth/sign_in_screen"
import MorningCallSubscription from "./pages/MorningCallSubscription";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/sign-in" replace />} />
      <Route path="/sign-in" element={<LoginScreen />} />
      <Route path="/dashboard" element={
        <PrivateRoute>
          <Dashboard />
        </PrivateRoute>
      } />
      <Route path="/user-management" element={
        <PrivateRoute>
          <UserManagement />
        </PrivateRoute>
      } />
      <Route path="/price-management" element={
        <PrivateRoute>
          <PriceManagent />
        </PrivateRoute>
      } />
      <Route path="/transactions-management" element={
        <PrivateRoute>
          <TransactionsManagement />
        </PrivateRoute>
      } />
      <Route path="/storage-fee" element={
        <PrivateRoute>
          <StorageFee />
        </PrivateRoute>
      } />
      <Route path="/autosave" element={
        <PrivateRoute>
          <AutoSave />
        </PrivateRoute>
      } />
      <Route path="/reports" element={
        <PrivateRoute>
          <Reports />
        </PrivateRoute>
      } />
      <Route path="/settings" element={
        <PrivateRoute>
          <Settings />
        </PrivateRoute>
      } />
      <Route path="/morning-call-subscription" element={
        <PrivateRoute>
          <MorningCallSubscription />
        </PrivateRoute>
      } />
    </Routes>
  );
};

export default AppRoutes;
