import { Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import UserManagement from "./pages/UserManagement";
import PriceManagent from "./pages/PriceManagent";
import TransactionsManagement from "./pages/TransactionsManagement";
import StorageFee from "./pages/StorageFee";
import AutoSave from "./pages/AutoSave";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/user-management" element={<UserManagement />} />
      <Route path="/price-management" element={<PriceManagent />} />
      <Route path="/transactions-management" element={<TransactionsManagement />} />
      <Route path="/storage-fee" element={<StorageFee />} />
      <Route path="/autosave" element={<AutoSave />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
};

export default AppRoutes;
