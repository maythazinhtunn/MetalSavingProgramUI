import { Dialog, DialogActions, DialogContent, DialogTitle, Button, Typography, useTheme, Box } from "@mui/material";

interface ConfirmationDialogProps {
  open: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmationDialog = ({ open, title, message, onConfirm, onCancel }: ConfirmationDialogProps) => {
  const theme = useTheme();

  return (
    <Dialog open={open} onClose={onCancel} PaperProps={{ sx: { borderRadius: 2, minWidth: 400 } }} >
      <DialogTitle sx={{ bgcolor: theme.palette.grey[100], borderBottom: `1px solid ${theme.palette.divider}`, py: 2, px: 3 }} >
        <Typography variant="h6" fontWeight={600}>
          {title}
        </Typography>
      </DialogTitle>
      
      <DialogContent sx={{ py: 3, px: 3 }}>
        <Typography variant="body1" color="text.secondary">
          {message}
        </Typography>
      </DialogContent>

      <DialogActions sx={{ borderTop: `1px solid ${theme.palette.divider}`, py: 2, px: 3, gap: 1 }} >
        <Button onClick={onCancel} variant="outlined" sx={{ px: 3, '&:hover': { bgcolor: theme.palette.action.hover } }} > Cancel </Button>
        <Button onClick={onConfirm} variant="contained" color="primary" sx={{ px: 3, '&:hover': { bgcolor: theme.palette.primary.dark } }} > Confirm </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmationDialog;