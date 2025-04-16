import { useEffect, useState } from "react";
import {
  Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, Paper, CircularProgress, Typography, Box,
  Button, Snackbar, Alert
} from "@mui/material";
import axiosInstance from "../api/axiosInstance";
interface AutoSaveItem {
  plan_id: string;
  plan_name: string;
  source_wallet_id: string;
  destination_wallet_id: string;
  start_date: string;
  end_date: string;
  frequency: number;
  remaining_frequency: number;
  total_collect: string;
  status: string;
  gsc_id: string;
  created_at: string;
  updated_at: string;
  type: 'goal' | 'plan';
  source_amount?: string;
}

const baseURL = process.env.REACT_APP_AUTOSAVE_API_BASE_URL;

const AutoSaveTable = () => {
  const [data, setData] = useState<AutoSaveItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const [snackbar, setSnackbar] = useState<{ open: boolean, message: string, severity: 'success' | 'error' }>({
    open: false, message: '', severity: 'success'
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get(`${baseURL}/api/autosave/getAll`);
      const goals = response.data.data.goals?.data || [];
      const plans = response.data.data.plans?.data || [];

      const normalizedGoals: AutoSaveItem[] = goals.map((item: any) => ({
        ...item,
        type: "goal"
      }));

      const normalizedPlans: AutoSaveItem[] = plans.map((item: any) => ({
        ...item,
        type: "plan"
      }));

      setData([...normalizedGoals, ...normalizedPlans]);
    } catch (error: any) {
      console.error("Error fetching autosave data:", error);
      setError("Failed to fetch autosave data");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveMetal = async () => {
    setActionLoading(true);
    try {
      await axiosInstance.post(`${baseURL}/api/autosave/saveMetal`);

      // Optional: Wait 1 second before refreshing
      setTimeout(() => {
        fetchData();
      }, 1000);

      setSnackbar({
        open: true,
        message: 'Metal autosave triggered successfully.',
        severity: 'success'
      });
    } catch (error) {
      console.error("Error triggering saveMetal:", error);
      setSnackbar({
        open: true,
        message: 'Failed to trigger metal autosave.',
        severity: 'error'
      });
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <CircularProgress />;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <>
      {/* Action Button */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Button variant="contained" onClick={handleSaveMetal} disabled={actionLoading}>
          {actionLoading ? 'Processing...' : 'Trigger Metal Save'}
        </Button>
      </Box>

      {/* Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Type</TableCell>
              <TableCell>Plan Name</TableCell>
              <TableCell>Plan ID</TableCell>
              <TableCell>Source Wallet</TableCell>
              <TableCell>Destination Wallet</TableCell>
              <TableCell>Frequency</TableCell>
              <TableCell>Remaining</TableCell>
              <TableCell>Total Collected</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((item, index) => (
              <TableRow key={index}>
                <TableCell>{item.type}</TableCell>
                <TableCell>{item.plan_name}</TableCell>
                <TableCell>{item.plan_id}</TableCell>
                <TableCell>{item.source_wallet_id}</TableCell>
                <TableCell>{item.destination_wallet_id}</TableCell>
                <TableCell>{item.frequency}</TableCell>
                <TableCell>{item.remaining_frequency}</TableCell>
                <TableCell>{item.total_collect}</TableCell>
                <TableCell>{item.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default AutoSaveTable;
