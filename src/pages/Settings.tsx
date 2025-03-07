import React from "react";
import { Paper, Typography } from "@mui/material";

const Settings = () => {
  return (
    <Paper sx={{ padding: 2 }}>
      <Typography variant="h6">Admin Profile Settings</Typography>
      <Typography variant="body1">Change your email, password, etc.</Typography>
      {/* Settings form components here */}
    </Paper>
  );
};

export default Settings;
