import React from "react";
import { Paper, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Divider, Box } from "@mui/material";

const customerBalances = [
  { asset: "XAU (45)", balance: "233.94220", price: "139.982226 (bid)", estimation: "32,747.75" },
  { asset: "SGD (34)", balance: "24,407.45", price: "1.00 (ask)", estimation: "24,407.45" },
  { asset: "XPT (12)", balance: "296.71211", price: "42.125921 (bid)", estimation: "12,499.27" },
  { asset: "XAG (19)", balance: "20,114.66738", price: "1.40466 (bid)", estimation: "28,254.27" },
  { asset: "USD (6)", balance: "2,076.67", price: "1.30847 (bid)", estimation: "2,717.26" },
];

const unhedgedAssets = [
  {
    asset: "XAU",
    position: "-0.17403 [-0.0056 oz]",
    avgPrice: "-1,011.3173 [-31,455.4853/oz]",
    price: "139.9822 (bid) [4,353.9339/oz]",
    estimation: "-24.36",
    pnl: "-200.36",
  },
  {
    asset: "XPT",
    position: "-2.25821 [-0.0726 oz]",
    avgPrice: "40.1412 [1,248.5295/oz]",
    price: "42.1259 (bid) [1,310.2626/oz]",
    estimation: "-95.13",
    pnl: "-4.48",
  },
  {
    asset: "XAG",
    position: "-352.32302 [-11.32745 oz]",
    avgPrice: "1.2793 [39.7907/oz]",
    price: "1.4047 (bid) [43.6898/oz]",
    estimation: "-494.89",
    pnl: "-44.17",
  },
  {
    asset: "USD",
    position: "244.13",
    avgPrice: "1.1417",
    price: "1.3086 (ask)",
    estimation: "319.47",
    pnl: "40.76",
  },
];

const Reports = () => {
  return (
    <Paper sx={{ padding: 3 }}>
      <Typography variant="h5" gutterBottom>
        Customer Balances
      </Typography>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Asset</TableCell>
              <TableCell>Balance</TableCell>
              <TableCell>Price (S$)</TableCell>
              <TableCell>Estimation (S$)</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {customerBalances.map((row, idx) => (
              <TableRow key={idx}>
                <TableCell>{row.asset}</TableCell>
                <TableCell>{row.balance}</TableCell>
                <TableCell>{row.price}</TableCell>
                <TableCell>{row.estimation}</TableCell>
              </TableRow>
            ))}
            <TableRow>
              <TableCell colSpan={3}><strong>Total</strong></TableCell>
              <TableCell><strong>100,626.00</strong></TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      <Divider sx={{ my: 4 }} />

      <Typography variant="h5" gutterBottom>
        Unhedged Assets
      </Typography>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Asset</TableCell>
              <TableCell>Position</TableCell>
              <TableCell>Avr. Price</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Estimation (S$)</TableCell>
              <TableCell>P&L (S$)</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {unhedgedAssets.map((row, idx) => (
              <TableRow key={idx}>
                <TableCell>{row.asset}</TableCell>
                <TableCell>{row.position}</TableCell>
                <TableCell>{row.avgPrice}</TableCell>
                <TableCell>{row.price}</TableCell>
                <TableCell>{row.estimation}</TableCell>
                <TableCell>{row.pnl}</TableCell>
              </TableRow>
            ))}
            <TableRow>
              <TableCell colSpan={4}><strong>Total</strong></TableCell>
              <TableCell><strong>-294.91</strong></TableCell>
              <TableCell><strong>-208.25</strong></TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default Reports;
