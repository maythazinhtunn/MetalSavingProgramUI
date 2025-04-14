import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import SignInScreen from "./pages/auth/sign_in_screen";
import SignUpScreen from "./pages/auth/sign_up_screen";
import OTPScreen from "./pages/auth/otp_screen";
import AppRoutes from "./routes";

const navbarHeight = 70;

const MainLayout = () => (
  <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
    <Navbar />
    <Box sx={{ display: "flex", flexGrow: 1, marginTop: `${navbarHeight}px` }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, padding: "20px", overflow: "auto" }}>
        <AppRoutes />
      </Box>
    </Box>
  </Box>
);

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/sign-in" element={<SignInScreen />} />
        <Route path="/sign-up" element={<SignUpScreen />} />
        <Route path="/confirm-otp" element={<OTPScreen />} />

        <Route path="/*" element={<MainLayout />} />
      </Routes>
    </Router>
  );
};

export default App;
