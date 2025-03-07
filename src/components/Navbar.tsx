import React from "react";
import { AppBar, Toolbar, Typography, IconButton, Box } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AccountCircle from "@mui/icons-material/AccountCircle";

const Navbar = () => {
  return (
    <AppBar 
      position="fixed"
      sx={{ 
        backgroundColor: "#FFFFFF", 
        width: "100%", // Full width
      }}
    >
      <Toolbar>
        {/* Company Logo */}
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <img 
            src="/company-logo.png" 
            alt="Company Logo" 
            style={{ height: 60 , marginTop: 5}} 
          />
          <Typography variant="h4" sx={{ ml: 2 }} color="#B8860B">
            GBNX Back Office
          </Typography>
        </Box>

        {/* Icons on the Right */}
        <Box sx={{ flexGrow: 1 }} />
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <IconButton  sx={{ fontSize: 30 }}>
            <NotificationsIcon />
          </IconButton>
          <IconButton  sx={{ fontSize: 30 }}>
            <AccountCircle />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
