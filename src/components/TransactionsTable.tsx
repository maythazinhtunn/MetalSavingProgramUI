import { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, Box, IconButton, Button, Checkbox } from "@mui/material";
import axiosInstance from "../api/axiosInstance";
import { Transaction, ApiResponse, Wallet } from "../types/transaction";
import PaginationControls from "../components/pagination/PaginationControls";
import { Link } from "react-router-dom";
import VisibilityIcon from "@mui/icons-material/Visibility";
import RollbackDialog from "./modalBox/RollbackDialog";
import UndoIcon from "@mui/icons-material/Undo";
import ToastProvider from "./common/ToastProvider";
import LoadingSpinner from "./common/LoadingSpinner";
import ErrorBoundary from "./common/ErrorBoundary";
import { useWalletUnits } from "../hooks/useWalletUnits";
import ConfirmationDialog from "./modalBox/ConfirmationDialog";
import { toast } from "react-toastify";


const baseURL = process.env.REACT_APP_AUTOSAVE_API_BASE_URL;

const TransactionsTable = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [walletData, setWalletData] = useState<{ [walletId: string]: Wallet }>( {} );
  const [userData, setUserData] = useState<{ [gscId: string]: { username: string }; }>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [pageSize, setPageSize] = useState(10); 
  const [rollbackDialogOpen, setRollbackDialogOpen] = useState(false);
  const walletIds = transactions.map((tx) => tx.wallet_id);
  const walletUnits = useWalletUnits(walletIds);

  const [selectedTransactionId, setSelectedTransactionId] = useState<string | null>(null);
  const [confirmationDialogOpen, setConfirmationDialogOpen] = useState(false);
  const [rollbackTradeId, setRollbackTradeId] = useState<string | null>(null);
  const [isRollbackProcessing, setIsRollbackProcessing] = useState(false);

  const handleRollbackClick = () => {
    if (!selectedTransactionId) {
      toast.error("Please select a transaction to rollback");
      return;
    }
    
    const selectedTransaction = transactions.find(tx => tx.transaction_id === selectedTransactionId);
    if (!selectedTransaction) {
      toast.error("Selected transaction not found");
      return;
    }
    
    setRollbackTradeId(selectedTransaction.trade_id);
    setConfirmationDialogOpen(true);
  };

  const handleConfirmRollback = async () => {
    if (!rollbackTradeId) return;

    setIsRollbackProcessing(true);
    try {
      const verifyResponse = await axiosInstance.get<ApiResponse>(
        `${baseURL}/api/transactions/`
      );
      
      const matchingTransactions = verifyResponse.data.transactions.filter(
        (tx: Transaction) => tx.trade_id === rollbackTradeId
      );

      if (matchingTransactions.length === 0) {
        toast.error(`No transactions found for Trade ID: ${rollbackTradeId}`);
        return;
      }

      const transactionIds = matchingTransactions.map(tx => tx.transaction_id);
      await axiosInstance.post(
        `${baseURL}/api/autosave/revertAutoSave`,
        { transactions: transactionIds }
      );

      toast.success("Rollback successful");
      fetchTransactions(page, pageSize);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message;
      toast.error(`Rollback failed: ${errorMessage}`);
    } finally {
      setIsRollbackProcessing(false);
      setConfirmationDialogOpen(false);
      setRollbackTradeId(null);
      setSelectedTransactionId(null);
    }
  };

  const fetchTransactions = async (
    currentPage: number,
    currentPageSize: number
  ) => {
    try {
      const response = await axiosInstance.get<ApiResponse>(
        `${baseURL}/api/transactions/`,
        { params: { page: currentPage, pageSize: currentPageSize } }
      );
      setTransactions(response.data.transactions);
      setTotalPages(response.data.totalPages);
      setLoading(false);
    } catch (err) {
      setError("Failed to fetch transactions");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions(page, pageSize);
  }, [page, pageSize]);

  useEffect(() => {
    if (transactions.length > 0) {
      const uniqueGscIds = Array.from(
        new Set(transactions.map((tx) => tx.gsc_id))
      );
      Promise.all(
        uniqueGscIds.map((id) =>
          axiosInstance
            .get<{ username: string }>(`${baseURL}/api/user/${id}`)
            .then((res) => ({ id, data: res.data }))
            .catch(() => ({ id, data: null }))
        )
      ).then((users) => {
        const uMap: { [key: string]: { username: string } } = {};
        users.forEach(({ id, data }) => {
          if (data) uMap[id] = data;
        });
        setUserData(uMap);
      });
    }
  }, [transactions]);

  if (loading) return <LoadingSpinner />;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <ErrorBoundary>
      <ToastProvider />
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h6"></Typography>
        <Button
          variant="contained"
          startIcon={<UndoIcon />}
          // onClick={() => setRollbackDialogOpen(true)}
          onClick={handleRollbackClick}
        >
          Rollback
        </Button>
      </Box>

      <ConfirmationDialog
        open={confirmationDialogOpen}
        title="Confirm Rollback"
        message={`Are you sure you want to rollback trade ${rollbackTradeId}?`}
        onConfirm={handleConfirmRollback}
        onCancel={() => {
          setConfirmationDialogOpen(false);
          setRollbackTradeId(null);
        }}
      />

      {/* <RollbackDialog
        open={rollbackDialogOpen}
        onClose={() => setRollbackDialogOpen(false)}
        onSuccess={() => fetchTransactions(page, pageSize)}
      /> */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell></TableCell>
              <TableCell>Trade Date</TableCell>
              <TableCell>Trade ID</TableCell>
              <TableCell>User Name</TableCell>
              {/* <TableCell>GSC ID</TableCell> */}
              {/* <TableCell>Wallet ID</TableCell> */}
              <TableCell>Wallet</TableCell>
              <TableCell>DR/CR</TableCell>
              <TableCell>Amount</TableCell>
              <TableCell>Reference</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {transactions.map((transaction, index) => {
              const serialNumber = (page - 1) * pageSize + index + 1;
              const wallet = walletData[transaction.wallet_id];
              const unit = walletUnits[transaction.wallet_id] || "N/A";
              let displayAmount = transaction.amount;
              if (["XAU", "XAG", "XPT"].includes(unit)) {
                const oz = parseFloat(transaction.amount);
                const gm = oz * 31.1035;
                displayAmount = `${oz}oz / ${gm.toFixed(3)}g`;
              }
              return (
                <TableRow key={transaction.transaction_id}>
                  {/* <TableCell>{serialNumber}</TableCell> */}
                  <TableCell>
                  <Checkbox
                    checked={selectedTransactionId === transaction.transaction_id}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedTransactionId(transaction.transaction_id);
                      } else {
                        setSelectedTransactionId(null);
                      }
                    }}
                  />
                </TableCell>
                  <TableCell>
                    {new Date(transaction.timestamp).toLocaleDateString()}
                  </TableCell>
                  <TableCell>{transaction.trade_id}</TableCell>
                  <TableCell>
                    {userData[transaction.gsc_id]?.username ||
                      transaction.gsc_id}
                  </TableCell>
                  {/* <TableCell>{transaction.gsc_id}</TableCell> */}
                  {/* <TableCell>{transaction.wallet_id}</TableCell> */}
                  {/* <TableCell>{unit}</TableCell> */}
                  <TableCell>
                    {transaction.wallet_id} ({unit})
                  </TableCell>
                  <TableCell>{transaction.dr_cr}</TableCell>
                  <TableCell>{displayAmount}</TableCell>
                  <TableCell>{transaction.ref}</TableCell>
                  <TableCell>
                    <Box
                      sx={{ display: "flex", gap: 1, justifyContent: "center" }}
                    >
                      <IconButton
                        component={Link}
                        to={`/transactions/${transaction.transaction_id}`}
                      >
                        <VisibilityIcon />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <PaginationControls
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </ErrorBoundary>
  );
};

export default TransactionsTable;
