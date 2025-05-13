import { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, CircularProgress, Typography, Box, IconButton, } from "@mui/material";
import axiosInstance from "../api/axiosInstance";
import { Transaction, ApiResponse, Wallet } from "../types/transaction";
import PaginationControls from "../components/pagination/PaginationControls";
import { Link } from "react-router-dom";
import VisibilityIcon from "@mui/icons-material/Visibility";

const baseURL = process.env.REACT_APP_AUTOSAVE_API_BASE_URL;

const TransactionsTable = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [walletData, setWalletData] = useState<{ [walletId: string]: Wallet }>( {} );
  const [userData, setUserData] = useState<{ [gscId: string]: { username: string } }>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 10;

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await axiosInstance.get<ApiResponse>(
          `${baseURL}/api/transactions/`,
          {
            params: { page, pageSize },
          }
        );
        setTransactions(response.data.transactions);
        setTotalPages(response.data.totalPages);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch users");
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [page]);

  useEffect(() => {
    if (transactions.length > 0) {
      const uniqueWalletIds = Array.from(
        new Set(transactions.map((tx) => tx.wallet_id))
      );
      Promise.all(
        uniqueWalletIds.map((walletId) =>
          axiosInstance
            .get<Wallet>(`${baseURL}/api/wallets/wallets/${walletId}`)
            .then((response) => ({ walletId, data: response.data }))
            .catch((err) => {
              console.error(`Error fetching wallet ${walletId}:`, err);
              return { walletId, data: null };
            })
        )
      ).then((results) => {
        const dataMap: { [walletId: string]: Wallet } = {};
        results.forEach(({ walletId, data }) => {
          if (data) {
            dataMap[walletId] = data;
          }
        });
        setWalletData(dataMap);
      });
      // fetch users
     const uniqueGscIds = Array.from(new Set(transactions.map(tx => tx.gsc_id)));
     Promise.all(
       uniqueGscIds.map(id =>
         axiosInstance
           .get<{ username: string }>(`${baseURL}/api/user/${id}`)
           .then(res => ({ id, data: res.data }))
           .catch(() => ({ id, data: null }))
       )
     ).then(users => {
       const uMap: { [key: string]: { username: string } } = {};
       users.forEach(({ id, data }) => { if (data) uMap[id] = data; });
       setUserData(uMap);
     });
    }
  }, [transactions]);

  if (loading) return <CircularProgress />;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Trade Date</TableCell>
              {/* <TableCell>GSC ID</TableCell> */}
              <TableCell>User Name</TableCell>
              {/* <TableCell>Wallet ID</TableCell> */}
              <TableCell>Unit</TableCell>
              <TableCell>DR/CR</TableCell>
              <TableCell>Amount</TableCell>
              <TableCell>Reference</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {transactions.map((transaction) => {
              const wallet = walletData[transaction.wallet_id];
             const unit = wallet?.unit || "";
              let displayAmount = transaction.amount;
              if (wallet && ["XAU", "XAG", "XPT"].includes(wallet.unit)) {
                const oz = parseFloat(transaction.amount);
                const gm = oz * 31.1035;
                displayAmount = `${oz}oz / ${gm.toFixed(3)}g`;
              }
              return (
                <TableRow key={transaction.transaction_id}>
                  <TableCell>
                    {new Date(transaction.timestamp).toLocaleDateString()}
                  </TableCell>
                  <TableCell>{userData[transaction.gsc_id]?.username || transaction.gsc_id}</TableCell>
                  {/* <TableCell>{transaction.gsc_id}</TableCell> */}
                  {/* <TableCell>{transaction.wallet_id}</TableCell> */}
                  <TableCell>{unit}</TableCell>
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
    </>
  );
};

export default TransactionsTable;
