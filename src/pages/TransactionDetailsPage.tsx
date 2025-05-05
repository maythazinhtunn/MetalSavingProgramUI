import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Box, Typography, Button, CircularProgress, Paper, Chip, } from "@mui/material";
import axiosInstance from "../api/axiosInstance";
import DetailItem from "../components/DetailItem";
import { TransactionDetails } from "../types/transaction";

const TransactionDetailsPage = () => {
  const { transactionId } = useParams();
  const navigate = useNavigate();
  const [transaction, setTransaction] = useState<TransactionDetails | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [wallet, setWallet] = useState<any>(null);
  const [user, setUser] = useState<{ username: string } | null>(null);

  useEffect(() => {
    const fetchTransactionDetails = async () => {
      try {
        setLoading(true);
        const response = await axiosInstance.get<TransactionDetails>(
          `${process.env.REACT_APP_AUTOSAVE_API_BASE_URL}/api/transactions/${transactionId}`
        );
        setTransaction(response.data);

        // Fetch wallet details
        const walletResponse = await axiosInstance.get(
          `${process.env.REACT_APP_AUTOSAVE_API_BASE_URL}/api/wallets/wallets/${response.data.wallet_id}`
        );
        setWallet(walletResponse.data);

        // Fetch username
        const userResponse = await axiosInstance.get<{ username: string }>(
          `${process.env.REACT_APP_AUTOSAVE_API_BASE_URL}/api/user/${response.data.gsc_id}`
        );
        setUser(userResponse.data);

        setError("");
      } catch (err) {
        setError("Failed to load transaction data");
      } finally {
        setLoading(false);
      }
    };

    fetchTransactionDetails();
  }, [transactionId]);

  if (loading) return <CircularProgress />;
  if (error) return <Typography color="error">{error}</Typography>;
  if (!transaction) return null;

  // Format amount display based on wallet type
  let displayAmount = transaction.amount;
  if (wallet && ["XAU", "XAG", "XPT"].includes(wallet.unit)) {
    const oz = parseFloat(transaction.amount);
    const gm = oz * 31.1035;
    displayAmount = `${oz}oz / ${gm.toFixed(3)}g`;
  }

  return (
    <Box sx={{ p: 4 }}>
      <Button variant="outlined" onClick={() => navigate(-1)} sx={{ mb: 3 }}>
        Back to Transactions
      </Button>

      <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
        <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
          Transaction Details - {transaction.trade_id}
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
            gap: 4,
            width: "100%",
          }}
        >
          {/* Left Column */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <Box>
              <Typography
                variant="h6"
                gutterBottom
                sx={{ color: "primary.main" }}
              >
                Transaction Details
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <DetailItem
                  label="Transaction ID"
                  value={transaction.transaction_id}
                />
                <DetailItem label="Trade ID" value={transaction.trade_id} />
                {/* <DetailItem label="GSC ID" value={transaction.gsc_id} /> */}
                <DetailItem
                 label="User Name"
                 value={user?.username || transaction.gsc_id}
                />
                <DetailItem label="Wallet ID" value={transaction.wallet_id} />
              </Box>
            </Box>

            <Box>
              <Typography
                variant="h6"
                gutterBottom
                sx={{ color: "primary.main" }}
              >
                Timing Information
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <DetailItem
                  label="Transaction Date"
                  value={new Date(transaction.timestamp).toLocaleDateString()}
                />
                <DetailItem
                  label="Transaction Time"
                  value={new Date(transaction.timestamp).toLocaleTimeString()}
                />
                <DetailItem
                  label="Created At"
                  value={new Date(transaction.created_at).toLocaleString()}
                />
                <DetailItem
                  label="Updated At"
                  value={new Date(transaction.updated_at).toLocaleString()}
                />
              </Box>
            </Box>
          </Box>

          {/* Right Column */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <Box>
              <Typography
                variant="h6"
                gutterBottom
                sx={{ color: "primary.main" }}
              >
                Amount Details
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <DetailItem
                  label="Direction"
                  value={
                    <Chip
                      label={transaction.dr_cr}
                      color={transaction.dr_cr === "DR" ? "error" : "success"}
                      size="small"
                    />
                  }
                />
                <DetailItem label="Amount" value={displayAmount} />
                {wallet && (
                  <DetailItem label="Wallet Type" value={wallet.unit} />
                )}
              </Box>
            </Box>

            <Box>
              <Typography
                variant="h6"
                gutterBottom
                sx={{ color: "primary.main" }}
              >
                References
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <DetailItem label="Reference Number" value={transaction.ref} />
                {wallet && (
                  <DetailItem label="Wallet Balance" value={wallet.balance} />
                )}
              </Box>
            </Box>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default TransactionDetailsPage;
