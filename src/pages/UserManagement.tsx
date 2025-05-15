import React, { useState } from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import UserTable from "../components/UserTable";
import MorningCallUserTable from "../components/MorningCallUserTable";
import AdminTable from "../components/AdminTable";
import AddFundDialog from "../components/AddFundDialog";

const UserManagement = () => {
  const [selectedTab, setSelectedTab] = useState("admin");
  // const [selectedTab, setSelectedTab] = useState<"admin" | "autosave" | "morningcall">("admin");
  const [openAddFundDialog, setOpenAddFundDialog] = useState(false);

  return (
    <div>
      <Box sx={{ display: "flex", justifyContent: "space-between", py: 2 }}>
        <Typography variant="h5" sx={{ flexGrow: 1, color: "#B8860B" }}>
          User Management
        </Typography>
        <Button
          sx={{
            backgroundColor: "#B8860B",
            color: "white"
          }}
          onClick={() => setOpenAddFundDialog(true)}
        >Add Fund to User</Button>
      </Box>

      <AppBar position="static" sx={{ backgroundColor: "black" }}>
        <Toolbar>
          <Box sx={{ display: "flex" }}>
            <Button
              onClick={() => setSelectedTab("admin")}
              sx={{
                textTransform: "none",
                color: selectedTab === "admin" ? "#B8860B" : "white",
                fontWeight: selectedTab === "admin" ? "bold" : "normal",
              }}
            >
              GBNX Backoffice Admin
            </Button>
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
      {selectedTab === "autosave" && <UserTable />}
      {selectedTab === "morningcall" && <MorningCallUserTable />}
      {selectedTab === "admin" && <AdminTable/>}
      </div>

      <AddFundDialog
        open={openAddFundDialog}
        onClose={() => setOpenAddFundDialog(false)}
      />
    </div>
  );
};

export default UserManagement;
