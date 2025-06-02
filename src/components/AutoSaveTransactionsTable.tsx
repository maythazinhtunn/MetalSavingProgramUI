import { useEffect, useState } from "react";
import { 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Paper, Typography, Box, CircularProgress, Pagination 
} from "@mui/material";
import axiosInstance from "../api/axiosInstance";
import { useWalletUnits } from "../hooks/useWalletUnits";
import { useUserDetails } from "../hooks/useUserDetails";
import { AutoSaveTransaction, ApiResponse } from "../types/autoSaveTransaction";

const baseURL = process.env.REACT_APP_AUTOSAVE_API_BASE_URL;

const AutoSaveTransactionsTable = () => {
  const [transactions, setTransactions] = useState<AutoSaveTransaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 10;

  const walletIds = transactions.map(tx => tx.wallet_id);
  const walletUnits = useWalletUnits(walletIds);
  
  const gscIds = transactions.map(tx => tx.gsc_id);
  const userDetails = useUserDetails(gscIds);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get<ApiResponse>(
        `${baseURL}/api/transactions/filter?tradeId=AUT&page=${page}&pageSize=${pageSize}`
      );
      
      if (response.data.success) {
        setTransactions(response.data.data);
        setTotalPages(response.data.pagination.totalPages);
      } else {
        setError("Failed to fetch transactions");
      }
    } catch (err) {
      console.error("Error fetching autosave transactions:", err);
      setError("Failed to fetch autosave transactions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [page]);

  const handlePageChange = (_event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  // Function to format amount based on wallet unit
  const formatAmount = (amount: string, walletId: string) => {
    const unit = walletUnits[walletId] || "";
    const amountNum = parseFloat(amount);
    
    if (isNaN(amountNum)) return amount; // Return original if not a number
    
    // Handle precious metals
    if (["XAU", "XAG", "XPT"].includes(unit)) {
      const grams = amountNum * 31.1035; // Convert oz to grams
      return `${amountNum} oz / ${grams.toFixed(4)} g`;
    }
    
    // Handle fiat currencies
    return amountNum.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 4
    });
  };

  if (loading) return <CircularProgress />;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <Box mt={4}>
      <Typography variant="h6" gutterBottom>
        AutoSave Transactions
      </Typography>
      
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Trade Date</TableCell>
              <TableCell>Trade ID</TableCell>
              <TableCell>User</TableCell>
              <TableCell>Wallet</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Amount</TableCell>
              <TableCell>Reference</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {transactions.map((transaction) => {
              const unit = walletUnits[transaction.wallet_id] || "N/A";
              const username = userDetails[transaction.gsc_id]?.username || transaction.gsc_id;
              const formattedAmount = formatAmount(transaction.amount, transaction.wallet_id);
              
              return (
                <TableRow key={transaction.transaction_id}>
                  <TableCell>
                    {new Date(transaction.timestamp).toLocaleDateString()}
                  </TableCell>
                  <TableCell>{transaction.trade_id}</TableCell>
                  <TableCell>{username}</TableCell>
                  <TableCell>
                    {transaction.wallet_id} ({unit})
                  </TableCell>
                  <TableCell>{transaction.dr_cr}</TableCell>
                  <TableCell>{formattedAmount}</TableCell>
                  <TableCell>{transaction.ref}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      {totalPages > 1 && (
        <Box display="flex" justifyContent="center" mt={2}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
          />
        </Box>
      )}
    </Box>
  );
};

export default AutoSaveTransactionsTable;