import React, { useState } from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import UserTable from "../components/UserTable";
import MorningCallUserTable from "../components/MorningCallUserTable";

const UserManagement = () => {
  const [selectedTab, setSelectedTab] = useState<"autosave" | "morningcall">("autosave");

  return (
    <div>
      <Typography variant="h5" sx={{ flexGrow: 1, pb: 2, color: "#B8860B" }}>
        User Management
      </Typography>

      <AppBar position="static" sx={{ backgroundColor: "black" }}>
        <Toolbar>
          <Box sx={{ display: "flex" }}>
            <Button
              onClick={() => setSelectedTab("autosave")}
              sx={{
                textTransform: "none",
                color: selectedTab === "autosave" ? "#B8860B" : "white",
                fontWeight: selectedTab === "autosave" ? "bold" : "normal",
              }}
            >
              AutoSave User
            </Button>
            <Button
              onClick={() => setSelectedTab("morningcall")}
              sx={{
                textTransform: "none",
                color: selectedTab === "morningcall" ? "#B8860B" : "white",
                fontWeight: selectedTab === "morningcall" ? "bold" : "normal",
              }}
            >
              Morning Call User
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <div style={{ padding: "20px" }}>
        {selectedTab === "autosave" ? <UserTable /> : <MorningCallUserTable />}
      </div>
    </div>
  );
};

export default UserManagement;
