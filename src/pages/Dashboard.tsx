import React from "react";
import { Box, Paper, Typography } from "@mui/material";
import DashboardWidgets from "../components/DashboardWidgets";

const Dashboard = () => {
  return (
    <Box sx={{ padding: 2 }}>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 2,
          marginBottom: 2,
        }}
      >
        {/* Card 1 */}
        <Box sx={{ flex: "1 1 300px" }}>
          <Paper sx={{ padding: 2 }}>
            <Typography variant="h6">Total Users</Typography>
            <Typography variant="h4">1,245</Typography>
          </Paper>
        </Box>

        {/* Card 2 */}
        <Box sx={{ flex: "1 1 300px" }}>
          <Paper sx={{ padding: 2 }}>
            <Typography variant="h6">Recent Activity</Typography>
            <Typography variant="h4">New sign-ups: 45</Typography>
          </Paper>
        </Box>

        {/* Card 3 */}
        <Box sx={{ flex: "1 1 300px" }}>
          <Paper sx={{ padding: 2 }}>
            <Typography variant="h6">Pending Tasks</Typography>
            <Typography variant="h4">5</Typography>
          </Paper>
        </Box>
      </Box>

      {/* Dashboard Widgets */}
      <DashboardWidgets />
    </Box>
  );
};

export default Dashboard;
