import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { Box, Toolbar } from "@mui/material";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes";

const navbarHeight = 70; // Adjust based on Navbar height

const App = () => {
  return (
    <Router>
      <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
        {/* Full-Width Navbar at the Top */}
        <Navbar />

        <Box sx={{ display: "flex", flexGrow: 1, marginTop: `${navbarHeight}px` }}>
          {/* Sidebar Below Navbar, Fixed to the Left */}
          <Sidebar />

          {/* Main Content Area */}
          <Box
            sx={{
              flexGrow: 1,
              padding: "20px",
              overflow: "auto",
            }}
          >
            <AppRoutes />
          </Box>
        </Box>
      </Box>
    </Router>
  );
};

export default App;
