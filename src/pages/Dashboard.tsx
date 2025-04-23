import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import { Box, Typography, Skeleton, Button, TextField, MenuItem, Select, InputLabel, FormControl, Stack, Card, CardContent, CircularProgress } from "@mui/material";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip } from "chart.js";
import axiosInstance from "../api/axiosInstance";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip);

interface Wallet {
  wallet_id: string;
  wallet_name: string;
  unit: string;
  balance: string;
  wallet_status: string;
  kyc_status: string;
}

const Dashboard = () => {
  const chartData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Spendings",
        data: [200, 250, 425, 300, 260, 280, 310],
        backgroundColor: ["#fbc02d", "#fbc02d", "#81c784", "#fbc02d", "#81c784", "#81c784", "#fbc02d"],
        borderRadius: 4,
      },
    ],
  };

  const chartOptions = {
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 100 },
      },
    },
  };

  const [wallets, setWallets] = useState<Wallet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWallets = async () => {
      try {
        setLoading(true);
        const userString = localStorage.getItem("userInfo");
        const user = userString ? JSON.parse(userString) : null;
        const gscID = user.gsc_id;
        const response = await axiosInstance.get<{ data: Wallet[] }>(`/api/wallets/user/${gscID}`);
        setWallets(response.data.data);
      } catch (error) {
        console.error("Error fetching wallets:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWallets();
  }, []);

  return (
    <Box sx={{ bgcolor: "white", p: 4, minHeight: "100vh" }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={5} alignItems="center">
        <Box flex={4}>
          <Bar data={chartData} options={chartOptions} height={120} />
        </Box>

        <Box flex={5}>
          <Typography variant="subtitle2">Total Balance</Typography>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h5" fontWeight="bold">
              15473.245 MYR
            </Typography>
            <FormControl size="small" sx={{ minWidth: 100 }}>
              <Select value="MYR">
                <MenuItem value="MYR">MYR</MenuItem>
                <MenuItem value="USD">USD</MenuItem>
                <MenuItem value="SGD">SGD</MenuItem>
              </Select>
            </FormControl>
          </Stack>

          <Stack direction="row" spacing={2} mt={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Currency</InputLabel>
              <Select value="MYR" label="Currency">
                <MenuItem value="MYR">MYR</MenuItem>
                <MenuItem value="USD">USD</MenuItem>
                <MenuItem value="SGD">SGD</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth size="small">
              <InputLabel>Choose Unit</InputLabel>
              <Select value="" label="Choose Unit">
                <MenuItem value="gm">gm</MenuItem>
                <MenuItem value="oz">oz</MenuItem>
              </Select>
            </FormControl>
          </Stack>

          <Stack direction="row" spacing={2} mt={3} justifyContent="space-around">
            <Box textAlign="center">
              <Typography variant="subtitle2">Gold</Typography>
              <Typography variant="body2">1285.5</Typography>
            </Box>
            <Box textAlign="center">
              <Typography variant="subtitle2">Silver</Typography>
              <Typography variant="body2">1285.5</Typography>
            </Box>
            <Box textAlign="center">
              <Typography variant="subtitle2">Platinum</Typography>
              <Typography variant="body2">1285.5</Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={2} mt={2}>
            <Box flex={1}>
              <Button variant="outlined" color="primary" size="small" fullWidth>
                Buy
              </Button>
            </Box>
            <Box flex={1}>
              <Button variant="contained" color="primary" size="small" fullWidth>
                Sell
              </Button>
            </Box>
          </Stack>
        </Box>
      </Stack>


      <Stack spacing={2} marginTop={5}>
        {loading ? (
          Array.from({ length: 2 }).map((_, rowIndex) => (
            <Box display="flex" gap={2} key={rowIndex}>
              {Array.from({ length: 3 }).map((_, i) => (
                <Box key={i} flex={1}>
                  <WalletCardSkeleton />
                </Box>
              ))}
            </Box>
          ))
        ) : (
          Array.from({ length: Math.ceil(wallets.length / 3) }).map((_, rowIndex) => (
            <Box display="flex" gap={2} key={rowIndex}>
              {wallets.slice(rowIndex * 3, rowIndex * 3 + 3).map((wallet) => (
                <Box key={wallet.wallet_id} flex={1}>
                  <WalletCard
                    name={wallet.unit}
                    assetValue={`${wallet.balance} ${wallet.unit}`}
                  />
                </Box>
              ))}
            </Box>
          ))
        )}
      </Stack>

    </Box>
  );
};

const WalletCard = ({
  name,
  assetValue,
}: {
  name: string;
  assetValue: string;
}) => {
  const [currency, setCurrency] = useState("MYR");
  return (
    <Card
      elevation={3}
      sx={(theme) => ({
        backgroundColor: "#fff",
        borderRadius: 2,
        boxShadow: theme.shadows[5],
        width: "100%",
        minHeight: 120,
      })}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between">
          <Box>
            <Typography variant="subtitle1" fontWeight="bold">
              {name}_Wallet
            </Typography>
            <Typography variant="h6" fontWeight="bold">0.00000</Typography>
            <Typography
              variant="body2"
              sx={(theme) => ({
                backgroundColor: theme.palette.primary.main,
                color: "#fff",
                borderRadius: 2,
                px: 1,
                py: 0.5,
                mt: 1,
                display: "inline-block",
              })}
            >
              {name}
            </Typography>
          </Box>
          <Box textAlign="right">
            <Typography variant="body2" color="text.secondary">
              Asset Value
            </Typography>
            <Typography variant="body2">{assetValue}</Typography>
            <FormControl size="small" sx={{ mt: 2 }}>
              <Select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                <MenuItem value="MYR">MYR</MenuItem>
                <MenuItem value="USD">USD</MenuItem>
                <MenuItem value="SGD">SGD</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

const WalletCardSkeleton = () => (
  <Card
    elevation={3}
    sx={{
      backgroundColor: "#fff",
      borderRadius: 2,
      width: "100%",
      minHeight: 120,
    }}
  >
    <CardContent>
      <Skeleton variant="text" width="60%" height={30} />
      <Skeleton variant="text" width="40%" height={25} />
      <Skeleton variant="rectangular" width="50px" height={25} sx={{ mt: 1, borderRadius: 2 }} />
      <Skeleton variant="text" width="50%" height={20} sx={{ mt: 2 }} />
      <Skeleton variant="text" width="40%" height={20} />
      <Skeleton variant="rectangular" width={80} height={30} sx={{ mt: 1, borderRadius: 1 }} />
    </CardContent>
  </Card>
);

export default Dashboard;
