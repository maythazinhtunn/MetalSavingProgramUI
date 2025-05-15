import { useState } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button, CircularProgress, } from "@mui/material";
import axiosInstance from "../../api/axiosInstance";
import { toast } from "react-toastify";
import { Transaction, ApiResponse } from "../../types/transaction";

const baseURL = process.env.REACT_APP_AUTOSAVE_API_BASE_URL;

interface RollbackDialogProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const RollbackDialog = ({ open, onClose, onSuccess }: RollbackDialogProps) => {
  const [tradeId, setTradeId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!tradeId.trim()) {
      setError("Please enter a Trade ID");
      return;
    }
    setLoading(true);
    setError("");

    try {
      // Step 1: Verify trade ID exists in transactions
      const verifyResponse = await axiosInstance.get<ApiResponse>(
        `${baseURL}/api/transactions`
      );

      const matchingTransactions = verifyResponse.data.transactions.filter(
        (tx: Transaction) => tx.trade_id === tradeId
      );

      if (matchingTransactions.length === 0) {
        setError(`No transactions found for Trade ID: ${tradeId}`);
        return;
      }

      // Step 2: Extract the transaction_id values
      const transactionIds = matchingTransactions.map(
        (tx) => tx.transaction_id
      );
      console.log("Found transaction IDs:", transactionIds);

      // Step 3: revert via POST
      const revertBody = { transactions: transactionIds };
      await axiosInstance.post(
        `${baseURL}/api/autosave/revertAutoSave`,
        revertBody
      );

      toast.success("Rollback successful");
      onClose();
      if (onSuccess) onSuccess();
    } catch (err: any) {
      console.error("Rollback failed:", err);
      const errorMessage = err.response?.data?.message || err.message;
      setError(errorMessage || "Failed to process rollback");
      toast.error(`Rollback failed: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Rollback Transactions</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          label="Trade ID"
          fullWidth
          variant="outlined"
          value={tradeId}
          onChange={(e) => setTradeId(e.target.value)}
          error={!!error}
          helperText={error}
          disabled={loading}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          color="primary"
          variant="contained"
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} /> : "Submit"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default RollbackDialog;
