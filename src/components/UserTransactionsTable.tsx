// Morning Call - User Transactions Table Component
import { useState, useEffect } from "react";
import { 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Paper, CircularProgress, Typography, Box, TextField, InputAdornment 
} from "@mui/material";
import axiosInstance from "../api/axiosInstance";
import PaginationControls from "../components/pagination/PaginationControls";
import { CalendarToday } from "@mui/icons-material";
import dayjs from "dayjs";
import { TransactionsResponse, Transaction } from "../types/userTransaction";

const UserTransactionsTable = ({ userName }: { userName: string }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  // Date state with 7-day default
  const today = dayjs().format("YYYY-MM-DD");
  const defaultFromDate = dayjs().subtract(6, "day").format("YYYY-MM-DD");
  const [fromDate, setFromDate] = useState(defaultFromDate);
  const [toDate, setToDate] = useState(today);
  const pageSize = 10;

  // Handle date validation
  useEffect(() => {
    const newToDate = dayjs(fromDate).add(6, "day");
    const cappedToDate = newToDate.isAfter(today) ? today : newToDate.format("YYYY-MM-DD");
    setToDate(cappedToDate);
  }, [fromDate]);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setLoading(true);
        const response = await axiosInstance.get<TransactionsResponse>(
          `${process.env.REACT_APP_MORNING_CALL_API_BASE_URL}/webhook/record/user`,
          {
            params: {
              name: userName,
              page_size: pageSize,
              page: page,
              ...(fromDate && { from_date: fromDate }),
              ...(toDate && { to_date: toDate })
            }
          }
        );
        setTransactions(response.data.transactions);
        setTotalPages(response.data.totalPages);
        setError("");
      } catch (err) {
        setError("Failed to load transactions");
      } finally {
        setLoading(false);
      }
    };

    if (userName) fetchTransactions();
  }, [userName, page, fromDate, toDate]);

  return (
    <Box sx={{ mt: 4 }}>
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        mb: 3,
        flexWrap: 'wrap',
        gap: 2 
      }}>
        <Typography variant="h5" component="h2">
          User Transactions - {userName}
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <TextField
            label="From Date"
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            inputProps={{ max: today }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <CalendarToday fontSize="small" />
                </InputAdornment>
              ),
            }}
            InputLabelProps={{ shrink: true }}
            size="small"
          />
          <TextField
            label="To Date"
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            inputProps={{ 
              min: fromDate,
              max: today 
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <CalendarToday fontSize="small" />
                </InputAdornment>
              ),
            }}
            InputLabelProps={{ shrink: true }}
            size="small"
          />
        </Box>
      </Box>

      {/* Rest of your table component remains the same */}
      {loading ? <CircularProgress /> : error ? (
        <Typography color="error">{error}</Typography>
      ) : (
        <>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Date</TableCell>
                  <TableCell>Phone</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Message Type</TableCell>
                  <TableCell>Details</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {transactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell>{new Date(transaction.date).toLocaleString()}</TableCell>
                    <TableCell>{transaction.phone}</TableCell>
                    <TableCell>
                      <Typography 
                        color={transaction.status === "delivered" ? "success.main" : "error.main"}
                        sx={{ textTransform: 'capitalize', fontWeight: 500 }}
                      >
                        {transaction.status}
                      </Typography>
                    </TableCell>
                    <TableCell>{transaction.message_type}</TableCell>
                    <TableCell sx={{ maxWidth: 300 }}>{transaction.detail_message}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <PaginationControls
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </Box>
  );
};

export default UserTransactionsTable;