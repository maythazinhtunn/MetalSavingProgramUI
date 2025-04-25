import React, { useState } from "react";
import { AppBar, Toolbar, Typography, IconButton, Box, Menu, MenuItem, Avatar, ListItemIcon } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { useNavigate } from "react-router-dom";
import PersonIcon from "@mui/icons-material/Person";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";

const Navbar = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [userInfo, setUserInfo] = useState<any>(null);
  const navigate = useNavigate();

  React.useEffect(() => {
    const userString = localStorage.getItem("userInfo");
    if (userString) {
      setUserInfo(JSON.parse(userString));
    }
  }, []);

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleViewProfile = () => {
    navigate("/profile");
    handleMenuClose();
  };

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    navigate("/sign-in");
    handleMenuClose();
  };

  const getInitials = (first: string, last: string, username: string) => {
    if (first && last) return `${first[0]}${last[0]}`.toUpperCase();
    return username?.slice(0, 2).toUpperCase();
  };

  return (
    <AppBar position="fixed" sx={{ backgroundColor: "#FFFFFF", width: "100%" }}>
      <Toolbar>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <img
            src="/company-logo.png"
            alt="Company Logo"
            style={{ height: 60, marginTop: 5 }}
          />
          <Typography variant="h4" sx={{ ml: 2 }} color="#B8860B">
            GBNX Back Office
          </Typography>
        </Box>

        <Box sx={{ flexGrow: 1 }} />
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <IconButton sx={{ fontSize: 30, mr: 2 }}>
            <NotificationsIcon sx={{ color: "#B8860B" }} />
          </IconButton>

          {userInfo ? (
            <Avatar
              alt={userInfo.firstName + " " + userInfo.lastName}
              sx={{
                cursor: "pointer",
                border: "2px solid #B8860B",
                backgroundColor: "#FAF3DC",
                color: "#B8860B",
              }}
              onClick={handleMenuClick}
            >
              {!userInfo.profile_picture && getInitials(userInfo.first_name, userInfo.last_name, userInfo.username)}
            </Avatar>
          ) : (
            <Avatar
              sx={{
                cursor: "pointer",
                border: "2px solid #B8860B",
                backgroundColor: "#FAF3DC",
                color: "#B8860B",
              }}
              onClick={handleMenuClick}
            >
              A
            </Avatar>
          )}

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            MenuListProps={{
              "aria-labelledby": "basic-button",
            }}
          >
            <MenuItem onClick={handleViewProfile}>
              <ListItemIcon>
                <PersonIcon fontSize="small" />
              </ListItemIcon>
              <Typography variant="body2">View Profile</Typography>
            </MenuItem>
            <MenuItem onClick={handleLogout}>
              <ListItemIcon>
                <ExitToAppIcon fontSize="small" />
              </ListItemIcon>
              <Typography variant="body2">Logout</Typography>
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
