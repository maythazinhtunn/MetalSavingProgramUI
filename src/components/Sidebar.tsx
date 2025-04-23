import React from "react";
import { Drawer, List, ListItem, ListItemText } from "@mui/material";
import { Link } from "react-router-dom";

// Icons
import DashboardIcon from "@mui/icons-material/Dashboard";
import GroupIcon from "@mui/icons-material/Group";
import PriceCheckIcon from "@mui/icons-material/PriceCheck";
import ReportIcon from "@mui/icons-material/Report";
import SettingsIcon from "@mui/icons-material/Settings";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import StorageIcon from "@mui/icons-material/Storage";
import SavingsIcon from '@mui/icons-material/Savings';
import AlarmIcon from '@mui/icons-material/Alarm';

const drawerWidth = 240;
const navbarHeight = 75; // Same as Navbar

const Sidebar = () => {
  return (
    <Drawer
      variant="permanent"
      anchor="left"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          backgroundColor: "#f2f3f4", // Ensures the paper inside the drawer also has the background color
          width: drawerWidth,
          boxSizing: "border-box",
          top: navbarHeight, // Starts below the Navbar
          height: `calc(100vh - ${navbarHeight}px)`, // Sidebar spans full height
        },
      }}
    >
      <List>
        <ListItem component={Link} to="/" >
          <DashboardIcon sx={{ marginRight: 2 }} />
          <ListItemText primary="Dashboard" />
        </ListItem>
        <ListItem component={Link} to="/user-management" >
          <GroupIcon sx={{ marginRight: 2 }} />
          <ListItemText primary="User Management" />
        </ListItem>
        <ListItem component={Link} to="/price-management" >
          <PriceCheckIcon sx={{ marginRight: 2 }} />
          <ListItemText primary="Price" />
        </ListItem>
        <ListItem component={Link} to="/transactions-management" >
          <AccountBalanceWalletIcon sx={{ marginRight: 2 }} />
          <ListItemText primary="Transactions" />
        </ListItem>
        <ListItem component={Link} to="/storage-fee" >
          <StorageIcon sx={{ marginRight: 2 }} />
          <ListItemText primary="Storage Fee" />
        </ListItem>
        <ListItem component={Link} to="/autosave" >
          <SavingsIcon sx={{ marginRight: 2 }} />
          <ListItemText primary="Autosave" />
        </ListItem>
        <ListItem component={Link} to="/reports" >
          <ReportIcon sx={{ marginRight: 2 }} />
          <ListItemText primary="Reports" />
        </ListItem>
        <ListItem component={Link} to="/settings" >
          <SettingsIcon sx={{ marginRight: 2 }} />
          <ListItemText primary="Settings" />
        </ListItem>
        <ListItem component={Link} to="/morning-call-subscription" >
          <AlarmIcon sx={{ marginRight: 2 }} />
          <ListItemText primary="Morning Call Subscription" />
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Sidebar;
