import React from "react";
import { Box, Paper, Typography } from "@mui/material";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const DashboardWidgets = () => {
  const lineChartData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "User Growth",
        data: [0, 30, 50, 60, 100, 150],
        borderColor: "rgba(75,192,192,1)",
        fill: false,
      },
    ],
  };

  const lineChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
    },
  };

  return (
    <Box sx={{ width: "100%", marginTop: 2 }}>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        {/* Widget Card */}
        <Box sx={{ flex: "1 1 300px" }}>
          <Paper sx={{ padding: 2 }}>
            <Typography variant="h6">User Growth</Typography>
            <Line data={lineChartData} options={lineChartOptions} />
          </Paper>
        </Box>

        {/* Widget Card */}
        <Box sx={{ flex: "1 1 300px" }}>
          <Paper sx={{ padding: 2 }}>
            <Typography variant="h6">Site Traffic</Typography>
            <Line data={lineChartData} options={lineChartOptions} />
          </Paper>
        </Box>

        {/* System Health Widget */}
        <Box sx={{ flex: "1 1 300px" }}>
          <Paper sx={{ padding: 2 }}>
            <Typography variant="h6">System Health</Typography>
            <Typography variant="body1">Servers: 5/5 (Running)</Typography>
            <Typography variant="body1">Uptime: 99.99%</Typography>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardWidgets;
