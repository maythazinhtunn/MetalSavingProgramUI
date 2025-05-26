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
<<<<<<< HEAD
import LoginScreen from "./pages/auth/sign_in_screen"
import UserProfile from "./pages/UserProfile";
=======
import LoginScreen from "./pages/auth/sign_in_screen";
import UserDetailsPage from "./pages/UserDetailsPage";
import TransactionDetailsPage from "./pages/TransactionDetailsPage";
>>>>>>> 9b32888b7c5b99ce7f0804dcd2a5aa1e47534215

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/sign-in" replace />} />
      <Route path="/sign-in" element={<LoginScreen />} />
<<<<<<< HEAD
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
      <Route path="/profile" element={
        <PrivateRoute>
          <UserProfile />
        </PrivateRoute>
      } />
=======
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/user-management"
        element={
          <PrivateRoute>
            <UserManagement />
          </PrivateRoute>
        }
      />
      <Route
        path="/user-management/:id"
        element={
          <PrivateRoute>
            <UserDetailsPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/price-management"
        element={
          <PrivateRoute>
            <PriceManagent />
          </PrivateRoute>
        }
      />
      <Route
        path="/transactions-management"
        element={
          <PrivateRoute>
            <TransactionsManagement />
          </PrivateRoute>
        }
      />
      <Route
        path="/transactions/:transactionId"
        element={
          <PrivateRoute>
            <TransactionDetailsPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/storage-fee"
        element={
          <PrivateRoute>
            <StorageFee />
          </PrivateRoute>
        }
      />
      <Route
        path="/autosave"
        element={
          <PrivateRoute>
            <AutoSave />
          </PrivateRoute>
        }
      />
      <Route
        path="/reports"
        element={
          <PrivateRoute>
            <Reports />
          </PrivateRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <PrivateRoute>
            <Settings />
          </PrivateRoute>
        }
      />
>>>>>>> 9b32888b7c5b99ce7f0804dcd2a5aa1e47534215
    </Routes>
  );
};

export default AppRoutes;
