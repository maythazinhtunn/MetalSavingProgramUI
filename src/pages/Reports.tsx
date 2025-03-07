import React from "react";
import { Paper, Typography } from "@mui/material";

const Reports = () => {
  return (
    <Paper sx={{ padding: 2 }}>
      <Typography variant="h6">Sales Report</Typography>
      {/* Include chart component here */}
      <Typography variant="h6">User Activity Report</Typography>
      {/* Include chart component here */}
    </Paper>
  );
};

export default Reports;
