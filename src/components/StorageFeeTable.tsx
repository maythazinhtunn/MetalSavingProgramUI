import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import {
  Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, Paper, CircularProgress, Typography, Button, Box,
  Dialog, DialogTitle, DialogContent, DialogContentText, Snackbar, Alert, Stack
} from "@mui/material";
import { LoadingButton } from "@mui/lab";

// Interfaces
interface StorageCacheItem {
  exchange_rate_id: number;
  exchange_rate_price: number;
  storage_fee: string;
  date: string;
}

interface StorageFee {
  wallet_id: string;
  source_wallet_id: string;
  fees_collected_at: string | null;
  total_fees_due: string;
  rate: string;
  storage_cache: StorageCacheItem[];
  created_at: string;
  updated_at: string;
}

const baseURL = process.env.REACT_APP_AUTOSAVE_API_BASE_URL;

const StorageFeeTable = () => {
  const [data, setData] = useState<StorageFee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedCache, setSelectedCache] = useState<StorageCacheItem[] | null>(null);
  const [actionLoading, setActionLoading] = useState<'collect' | 'execute' | null>(null);
  const [snackbar, setSnackbar] = useState<{ open: boolean, message: string, severity: 'success' | 'error' }>({
    open: false, message: '', severity: 'success'
  });

  // Fetch the data when page or pageSize changes
  useEffect(() => {
    fetchData(page, pageSize);
  }, [page, pageSize]);

  // Fetch data from the server
  const fetchData = async (page: number, pageSize: number) => {
    setLoading(true);
    try {
      const response = await axiosInstance.get(`${baseURL}/api/storagefee?page=${page}&pageSize=${pageSize}`);
      setData(response.data.storageFee); // Update all rows
      console.log("FetchData", JSON.stringify(response.data.storageFee, null, 2));
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error("Error fetching data:", error);
      setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

// Handle the global action (collect or execute)
const handleGlobalAction = async (type: 'collect' | 'execute') => {
  setActionLoading(type);
  const url = `${baseURL}/api/storagefee/${type}`;
  try {
    await axiosInstance.post(url); // Perform the collect or execute action

    // Delay fetching data by 1 second
    setTimeout(() => {
      fetchData(page, pageSize); // Re-fetch after delay
    }, 1000);

    // Show success message
    setSnackbar({
      open: true,
      message: `Successfully ${type === 'collect' ? 'collected' : 'executed'} storage fees.`,
      severity: 'success',
    });

  } catch (error) {
    console.error(`Error during ${type}:`, error);

    // Show error message
    setSnackbar({
      open: true,
      message: `Failed to ${type} storage fees.`,
      severity: 'error',
    });
  } finally {
    setActionLoading(null);
  }
};


  if (loading) return <CircularProgress />;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <>
      {/* Global Actions */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Stack direction="row" spacing={2}>
          <LoadingButton
            variant="contained"
            loading={actionLoading === 'collect'}
            onClick={() => handleGlobalAction('collect')}
          >
            Collect Storage Fees
          </LoadingButton>
          <LoadingButton
            variant="outlined"
            color="secondary"
            loading={actionLoading === 'execute'}
            onClick={() => handleGlobalAction('execute')}
          >
            Execute Storage Fees
          </LoadingButton>
        </Stack>
      </Box>

      {/* Table */}
      <TableContainer component={Paper}>
        {loading ? (
          <Box display="flex" justifyContent="center" p={2}>
            <CircularProgress />
          </Box>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Wallet ID</TableCell>
                <TableCell>Source Wallet ID</TableCell>
                <TableCell>Total Fees Due (USD)</TableCell>
                <TableCell>Rate</TableCell>
                <TableCell>Fees Collected At</TableCell>
                <TableCell>Storage Cache</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((item, idx) => (
                <TableRow key={idx}>
                  <TableCell>{item.wallet_id}</TableCell>
                  <TableCell>{item.source_wallet_id}</TableCell>
                  <TableCell>${item.total_fees_due}</TableCell>
                  <TableCell>{item.rate}</TableCell>
                  <TableCell>{item.fees_collected_at ? new Date(item.fees_collected_at).toLocaleString() : "N/A"}</TableCell>
                  <TableCell>
                    <Button variant="outlined" onClick={() => setSelectedCache(item.storage_cache)}>
                      View Cache
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </TableContainer>

      {/* Pagination */}
      <Box display="flex" justifyContent="center" mt={2} gap={2}>
        <Button
          variant="contained"
          disabled={page === 1}
          onClick={() => setPage(prev => Math.max(prev - 1, 1))}
        >
          Previous
        </Button>
        <Typography>Page {page} of {totalPages}</Typography>
        <Button
          variant="contained"
          disabled={page === totalPages}
          onClick={() => setPage(prev => Math.min(prev + 1, totalPages))}
        >
          Next
        </Button>
      </Box>

      {/* Dialog for Storage Cache */}
      <Dialog open={!!selectedCache} onClose={() => setSelectedCache(null)} maxWidth="sm" fullWidth>
        <DialogTitle>Storage Cache</DialogTitle>
        <DialogContent>
          {selectedCache && selectedCache.length > 0 ? (
            selectedCache.map((item, i) => (
              <DialogContentText key={i}>
                <strong>Date:</strong> {new Date(item.date).toLocaleDateString()}<br />
                <strong>Exchange Rate ID:</strong> {item.exchange_rate_id}<br />
                <strong>Price:</strong> {item.exchange_rate_price}<br />
                <strong>Storage Fee:</strong> {item.storage_fee}<br /><br />
              </DialogContentText>
            ))
          ) : (
            <DialogContentText>No cache data available.</DialogContentText>
          )}
        </DialogContent>
      </Dialog>

      {/* Snackbar for feedback */}
      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default StorageFeeTable;
