import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  CircularProgress,
} from '@mui/material';
import axiosInstance from '../api/axiosInstance';

interface AdminOTPDialogProps {
  open: boolean;
  email: string;
  onClose: () => void;
}

const inputStyle = {
  '& label.Mui-focused': {
    color: '#B8860B',
  },
  '& .MuiOutlinedInput-root': {
    '&.Mui-focused fieldset': {
      borderColor: '#B8860B',
    },
  },
  '& input': {
    caretColor: '#B8860B',
  },
};

const AdminOTPDialog: React.FC<AdminOTPDialogProps> = ({ open, email, onClose }) => {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleVerifyOtp = async () => {
    if (!otp) {
      setError('Please enter the OTP.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axiosInstance.post('/api/auth/register-admin/verify-otp', {
        email,
        otp,
      });

      console.log('OTP verified:', response.data);
      setSuccess(true);

      // Close after a short delay
      setTimeout(() => {
        onClose();
        setOtp('');
        setSuccess(false);
      }, 1000);
    } catch (err: any) {
      const msg = err.response?.data?.error || 'Invalid OTP. Try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle color="#B8860B">Verify OTP</DialogTitle>
      <DialogContent>
        <Typography sx={{ mb: 2 }}>
          An OTP has been sent to your email: <strong>{email}</strong>
        </Typography>
        <TextField
          fullWidth
          label="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          margin="normal"
          sx={inputStyle}
        />
        {error && (
          <Typography color="error" sx={{ mt: 1, textAlign: 'center' }}>
            {error}
          </Typography>
        )}
        {success && (
          <Typography color="success.main" sx={{ mt: 1, textAlign: 'center' }}>
            OTP verified successfully!
          </Typography>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{
            borderColor: '#B8860B',
            color: '#B8860B',
            '&:hover': {
              borderColor: '#DAA520',
              backgroundColor: '#FAF3DC',
            },
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleVerifyOtp}
          variant="contained"
          sx={{
            backgroundColor: '#B8860B',
            color: 'white',
            '&:hover': {
              backgroundColor: '#DAA520',
            },
          }}
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} sx={{ color: 'white' }} /> : 'Verify'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AdminOTPDialog;
