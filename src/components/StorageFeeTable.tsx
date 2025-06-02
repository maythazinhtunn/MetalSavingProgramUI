import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, CircularProgress, Typography, Button, Box, Dialog, DialogTitle, DialogContent, DialogContentText, Snackbar, Alert, Stack, FormControl, InputLabel, Select, MenuItem, IconButton, } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { StorageCacheItem, StorageFee } from "../types/storageFee";
import LoadingSpinner from "./common/LoadingSpinner";
import PaginationControls from "../components/pagination/PaginationControls";
import { useWalletUnits } from "../hooks/useWalletUnits";
import { useWalletDetails } from "../hooks/useWalletDetails";
import { useUserDetails } from "../hooks/useUserDetails";
import { CustomTextField } from "./forms/CustomTextField";
import { Search } from "@mui/icons-material";
import { CustomSelect } from "./forms/CustomSelect";

const baseURL = process.env.REACT_APP_AUTOSAVE_API_BASE_URL;

const StorageFeeTable = () => {
  const [data, setData] = useState<StorageFee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedCache, setSelectedCache] = useState<StorageCacheItem[] | null>(
    null
  );
  const [actionLoading, setActionLoading] = useState<
    "collect" | "execute" | null
  >(null);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({ open: false, message: "", severity: "success" });

  const [walletIds, setWalletIds] = useState<string[]>([]);
  const walletUnits = useWalletUnits(walletIds);

  const [selectedCurrency, setSelectedCurrency] = useState<"USD" | "SGD">(
    "USD"
  );
  const [exchangeRate, setExchangeRate] = useState<number | null>(null);
  const [isExchangeRateLoading, setIsExchangeRateLoading] = useState(false);

  const walletDetails = useWalletDetails(walletIds);

  const gscIds = Object.values(walletDetails).map(w => w?.gsc_id);
  const userDetails = useUserDetails(gscIds);

  // Fetch exchange rate data
  useEffect(() => {
    const fetchExchangeRate = async () => {
      setIsExchangeRateLoading(true);
      try {
        const response = await axiosInstance.get(
          `${baseURL}/api/exchange-rates/10am-price`
        );
        const usdSgdData = response.data.USDSGD;
        if (usdSgdData) {
          setExchangeRate(usdSgdData.ask_price);
        } else {
          throw new Error("USDSGD data not found");
        }
      } catch (error) {
        console.error("Error fetching exchange rate:", error);
        setSnackbar({
          open: true,
          message: "Failed to fetch exchange rates. Displaying amounts in USD.",
          severity: "error",
        });
        setExchangeRate(null);
      } finally {
        setIsExchangeRateLoading(false);
      }
    };
    fetchExchangeRate();
  }, []);

  useEffect(() => {
    if (data.length > 0) {
      const ids = data.flatMap((item) => [
        item.wallet_id,
        item.source_wallet_id,
      ]);
      setWalletIds(ids);
    }
  }, [data]);

  // Fetch the data when page or pageSize changes
  useEffect(() => {
    fetchData(page, pageSize);
  }, [page, pageSize]);

  // Fetch data from the server
  const fetchData = async (page: number, pageSize: number) => {
    setLoading(true);
    try {
      const response = await axiosInstance.get(
        `${baseURL}/api/storagefee?page=${page}&pageSize=${pageSize}`
      );
      setData(response.data.storageFee); // Update all rows
      // console.log(
      //   "FetchData",
      //   JSON.stringify(response.data.storageFee, null, 2)
      // );
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error("Error fetching data:", error);
      setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };
  // Handle the global action (collect or execute)
  const handleGlobalAction = async (type: "collect" | "execute") => {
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
        message: `Successfully ${type === "collect" ? "collected" : "executed"
          } storage fees.`,
        severity: "success",
      });
    } catch (error) {
      console.error(`Error during ${type}:`, error);

      // Show error message
      setSnackbar({
        open: true,
        message: `Failed to ${type} storage fees.`,
        severity: "error",
      });
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <>
      {/* Global Actions */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Stack direction="row" spacing={2}>
          <LoadingButton
            variant="contained"
            loading={actionLoading === "collect"}
            onClick={() => handleGlobalAction("collect")}
          >
            Collect Storage Fees
          </LoadingButton>
          <LoadingButton
            variant="outlined"
            color="secondary"
            loading={actionLoading === "execute"}
            onClick={() => handleGlobalAction("execute")}
          >
            Execute Storage Fees
          </LoadingButton>
        </Stack>
        <FormControl variant="outlined" size="small" sx={{ minWidth: 120 }}>
          <InputLabel>Currency</InputLabel>
          <Select
            value={selectedCurrency}
            onChange={(e) =>
              setSelectedCurrency(e.target.value as "USD" | "SGD")
            }
            label="Currency"
            disabled={isExchangeRateLoading}
          >
            <MenuItem value="USD">USD</MenuItem>
            <MenuItem value="SGD" disabled={!exchangeRate}>
              SGD {isExchangeRateLoading && "(Loading...)"}
            </MenuItem>
          </Select>
        </FormControl>
      </Box>

      <Box sx={{
        display: "flex",
        gap: 2
      }}>
        <CustomSelect
          name={""}
          label={"Wallet Type"}
          value={""}
          options={[
            { label: "USD Wallet", value: "USD" },
            { label: "SGD Wallet", value: "SGD" },
            { label: "MYR Wallet", value: "MYR" },
            { label: "XAU Wallet", value: "XAU" },
            { label: "XAG Wallet", value: "XAG" },
            { label: "XPT Wallet", value: "XPT" },
          ]}
          onChange={function (e: import("@mui/material").SelectChangeEvent<string>): void {
            throw new Error("Function not implemented.");
          }}
        />
        <CustomTextField
          name={""}
          label={"Wallet Id"}
          value={""}
          onChange={function (e: React.ChangeEvent<HTMLInputElement>): void {
            throw new Error("Function not implemented.");
          }}
        />
        <CustomTextField
          name={""}
          label={"GSC Id"}
          value={""}
          onChange={function (e: React.ChangeEvent<HTMLInputElement>): void {
            throw new Error("Function not implemented.");
          }}
        />
        <CustomTextField
          name={""}
          label={"User Name"}
          value={""}
          onChange={function (e: React.ChangeEvent<HTMLInputElement>): void {
            throw new Error("Function not implemented.");
          }}
        />
        <IconButton
          sx={{
            width: 50,
            height: 40,
            backgroundColor: 'primary.main',
            color: '#fff',
            borderRadius: 2,
            '&:hover': {
              backgroundColor: 'primary.dark',
            },
          }}
          onClick={() => {
            //
          }}
        >
          <Search />
        </IconButton>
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
                <TableCell>#</TableCell>
                <TableCell>Wallet</TableCell>
                <TableCell>Source Wallet</TableCell>
                <TableCell>GSC ID</TableCell>
                <TableCell>Username</TableCell>
                {/* <TableCell>Wallet ID</TableCell>
                <TableCell>Source Wallet ID</TableCell> */}
                {/* <TableCell>Total Fees Due (USD)</TableCell> */}
                <TableCell>Total Fees Due ({selectedCurrency})</TableCell>
                <TableCell>Rate</TableCell>
                <TableCell>Fees Collected At</TableCell>
                <TableCell>Storage Cache</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((item, idx) => {
                const usdAmount = Number(item.total_fees_due);
                const displayAmount =
                  selectedCurrency === "SGD" && exchangeRate
                    ? usdAmount * exchangeRate
                    : usdAmount;
                const formattedAmount = displayAmount.toFixed(12);
                const gscId = walletDetails[item.wallet_id]?.gsc_id;
                return (
                  <TableRow key={idx}>
                    <TableCell>{(page - 1) * pageSize + idx + 1}</TableCell>
                    <TableCell>
                      {item.wallet_id} ({walletUnits[item.wallet_id] || "N/A"}){" "}
                    </TableCell>
                    <TableCell>
                      {item.source_wallet_id} (
                      {walletUnits[item.source_wallet_id] || "N/A"})
                    </TableCell>
                    <TableCell>
                      {walletDetails[item.wallet_id]?.gsc_id || "N/A"}
                    </TableCell>
                    <TableCell>
                      {gscId ? userDetails[gscId]?.username || "Loading..." : "N/A"}
                    </TableCell>
                    <TableCell>
                      {selectedCurrency === "SGD"
                        ? `S$${formattedAmount}`
                        : `$${formattedAmount}`}
                    </TableCell>
                    <TableCell>{item.rate}</TableCell>
                    <TableCell>
                      {item.fees_collected_at
                        ? new Date(item.fees_collected_at).toLocaleString()
                        : "N/A"}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="outlined"
                        onClick={() => setSelectedCache(item.storage_cache)}
                      >
                        View Cache
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </TableContainer>
      <PaginationControls
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      {/* Dialog for Storage Cache */}
      <Dialog
        open={!!selectedCache}
        onClose={() => setSelectedCache(null)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Storage Cache</DialogTitle>
        <DialogContent>
          {selectedCache && selectedCache.length > 0 ? (
            selectedCache.map((item, i) => (
              <DialogContentText key={i}>
                <strong>Date:</strong>{" "}
                {new Date(item.date).toLocaleDateString()}
                <br />
                <strong>Exchange Rate ID:</strong> {item.exchange_rate_id}
                <br />
                <strong>Price:</strong> {item.exchange_rate_price}
                <br />
                <strong>Storage Fee:</strong> {item.storage_fee}
                <br />
                <br />
              </DialogContentText>
            ))
          ) : (
            <DialogContentText>No cache data available.</DialogContentText>
          )}
        </DialogContent>
      </Dialog>

      {/* Snackbar for feedback */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default StorageFeeTable;


