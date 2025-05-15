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
import AdminOTPDialog from './AdminOTPDialog'; 

interface AddAdminDialogProps {
  open: boolean;
  onClose: () => void;
  onCreate: () => void;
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

const AddAdminDialog: React.FC<AddAdminDialogProps> = ({ open, onClose, onCreate }) => {
  const [username, setUsername] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [otpDialogOpen, setOtpDialogOpen] = useState(false); // ✅ for OTP dialog

  const handleCreateUser = async () => {
    // Validate empty fields
    if (!username || !firstName || !email || !phone || !password || !confirmPassword) {
      setError("All fields are required.");
      return;
    }
  
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
  
    const userData = {
      username,
      email,
      password,
      phone_number: phone,
      first_name: firstName,
      last_name: lastName,
    };
  
    setLoading(true);
    setError(null);
  
    try {
      await axiosInstance.post('/api/auth/register', userData);
      setOtpDialogOpen(true); // ✅ Show OTP dialog
      onCreate(); // Optional: notify parent
    } catch (err: any) {
      const msg = err.response?.data?.error || 'User creation failed.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };
  

  const handleOtpClose = () => {
    setOtpDialogOpen(false);
    onClose(); // Close the main dialog after OTP verified
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
        <DialogTitle color="#B8860B">Add New Admin</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 1 }}>
            <TextField fullWidth label="Username" value={username} onChange={(e) => setUsername(e.target.value)} margin="normal" sx={inputStyle} />
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField fullWidth label="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} margin="normal" sx={inputStyle} />
              <TextField fullWidth label="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} margin="normal" sx={inputStyle} />
            </Box>
            <TextField fullWidth label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} margin="normal" sx={inputStyle} />
            <TextField fullWidth label="Phone Number" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} margin="normal" sx={inputStyle} />
            <TextField fullWidth label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} margin="normal" sx={inputStyle} />
            <TextField fullWidth label="Confirm Password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} margin="normal" sx={inputStyle} />
            {error && (
              <Typography color="error" sx={{ mt: 1, textAlign: 'center' }}>
                {error}
              </Typography>
            )}
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={onClose} variant="outlined" sx={{ borderColor: '#B8860B', color: '#B8860B', '&:hover': { borderColor: '#DAA520', backgroundColor: '#FAF3DC' } }}>
            Cancel
          </Button>
          <Button onClick={handleCreateUser} variant="contained" sx={{ backgroundColor: '#B8860B', color: 'white', '&:hover': { backgroundColor: '#DAA520' } }} disabled={loading}>
            {loading ? <CircularProgress size={24} sx={{ color: 'white' }} /> : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* ✅ OTP Dialog */}
      {otpDialogOpen && (
        <AdminOTPDialog open={otpDialogOpen} email={email} onClose={handleOtpClose} />
      )}
    </>
  );
};

export default AddAdminDialog;
