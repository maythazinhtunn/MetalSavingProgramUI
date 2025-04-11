
import { useEffect, useState } from "react";
import axios from "axios";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, CircularProgress, Typography } from "@mui/material";

interface Transaction {
  transaction_id: string;
  trade_id: string;
  timestamp: string;
  gsc_id: string;
  wallet_id: string;
  dr_cr: "DR" | "CR";
  amount: string;
  ref: string;
  created_at: string;
  updated_at: string;
}

interface ApiResponse {
  totalTransaction: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  transactions: Transaction[];
}

interface Wallet {
  wallet_id: string;
  gsc_id: string;
  wallet_name: string;
  unit: string;
  balance: string;
  update_admin_id: string | null;
  wallet_status: string;
  kyc_status: string;
  created_at: string;
  updated_at: string;
}

const TransactionsTable = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [walletData, setWalletData] = useState<{ [walletId: string]: Wallet }>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await axios.get<ApiResponse>("https://uat-api.goldpluscapital.com/api/transactions");
      setTransactions(response.data.transactions);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching transactions:", error);
      setError("Failed to fetch transactions");
      setLoading(false);
    }
  };

  useEffect(() => {
    if (transactions.length > 0) {
      const uniqueWalletIds = Array.from(new Set(transactions.map(tx => tx.wallet_id)));
      Promise.all(
        uniqueWalletIds.map(walletId =>
          axios.get<Wallet>(`https://uat-api.goldpluscapital.com/api/wallets/wallets/${walletId}`)
            .then(response => ({ walletId, data: response.data }))
            .catch(err => {
              console.error(`Error fetching wallet ${walletId}:`, err);
              return { walletId, data: null };
            })
        )
      ).then(results => {
        const dataMap: { [walletId: string]: Wallet } = {};
        results.forEach(({ walletId, data }) => {
          if (data) {
            dataMap[walletId] = data;
          }
        });
        setWalletData(dataMap);
      });
    }
  }, [transactions]);

  if (loading) return <CircularProgress />;

  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Transaction ID</TableCell>
          <TableCell>Trade ID</TableCell>
            <TableCell>Trade Date</TableCell>
            <TableCell>GSC ID</TableCell>
            <TableCell>Wallet ID</TableCell>
            <TableCell>DR/CR</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Reference</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {transactions.map((transaction) => {
            const wallet = walletData[transaction.wallet_id];
            let displayAmount = transaction.amount;
            if (wallet && ["XAU", "XAG", "XPT"].includes(wallet.unit)) {
              // Convert the amount from oz to g if wallet unit is metal.
              const oz = parseFloat(transaction.amount);
              const gm = oz * 31.1035;
              displayAmount = `${oz}oz / ${gm.toFixed(3)}g`;
            }
            return (
              <TableRow key={transaction.transaction_id}>
                <TableCell>{transaction.transaction_id}</TableCell>
                <TableCell>{transaction.trade_id}</TableCell>
                <TableCell>{new Date(transaction.timestamp).toLocaleDateString()}</TableCell>
                <TableCell>{transaction.gsc_id}</TableCell>
                <TableCell>{transaction.wallet_id}</TableCell>
                <TableCell>{transaction.dr_cr}</TableCell>
                <TableCell>{displayAmount}</TableCell>
                <TableCell>{transaction.ref}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default TransactionsTable;
