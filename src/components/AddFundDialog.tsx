import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Box,
} from '@mui/material';

interface AddFundDialogProps {
  open: boolean;
  onClose: () => void;
}

const dropdownStyle = { 
  '& .MuiInputLabel-root.Mui-focused': { color: '#B8860B' },
    '& .MuiOutlinedInput-root': {
      '&.Mui-focused fieldset': {
        borderColor: '#B8860B',
      },
    },
};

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

const AddFundDialog: React.FC<AddFundDialogProps> = ({ open, onClose }) => {
  const [selectedUser, setSelectedUser] = useState('');
  const [metalType, setMetalType] = useState('');
  const [buyAmount, setBuyAmount] = useState('');
  const [sellAmount, setSellAmount] = useState('');
  const [unitType, setUnitType] = useState('');

  const handleTrade = () => {
    console.log({
      selectedUser,
      metalType,
      buyAmount,
      sellAmount,
      unitType,
    });
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle color='#B8860B'>Add Fund to User</DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          <FormControl fullWidth sx={dropdownStyle}>
            <InputLabel id="user-label">User</InputLabel>
            <Select
              labelId="user-label"
              value={selectedUser}
              label="User"
              onChange={(e) => setSelectedUser(e.target.value)}
            >
              <MenuItem value="user1">User 1</MenuItem>
              <MenuItem value="user2">User 2</MenuItem>
              <MenuItem value="user3">User 3</MenuItem>
            </Select>
          </FormControl>

          <FormControl fullWidth sx={dropdownStyle}>
            <InputLabel id="metal-label">Metal Type</InputLabel>
            <Select
              labelId="metal-label"
              value={metalType}
              label="Metal Type"
              onChange={(e) => setMetalType(e.target.value)}
            >
              <MenuItem value="XAU">XAU</MenuItem>
              <MenuItem value="XAG">XAG</MenuItem>
              <MenuItem value="XPT">XPT</MenuItem>
            </Select>
          </FormControl>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              label="Buy"
              type="number"
              fullWidth
              value={buyAmount}
              onChange={(e) => setBuyAmount(e.target.value)}
              sx={inputStyle}
            />
            <TextField
              label="Sell"
              type="number"
              fullWidth
              value={sellAmount}
              onChange={(e) => setSellAmount(e.target.value)}
              sx={inputStyle}
            />
          </Box>

          <FormControl fullWidth sx={dropdownStyle}>
            <InputLabel id="unit-label">Unit Type</InputLabel>
            <Select
              labelId="unit-label"
              value={unitType}
              label="Unit Type"
              onChange={(e) => setUnitType(e.target.value)}
            >
              <MenuItem value="oz">oz</MenuItem>
              <MenuItem value="gm">gm</MenuItem>
            </Select>
          </FormControl>
        </Box>
        <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
          <Button
            fullWidth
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
            fullWidth
            variant="contained"
            sx={{
              backgroundColor: '#B8860B',
              color: 'white',
              '&:hover': {
                backgroundColor: '#DAA520',
              }
            }}
          >
            Trade
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default AddFundDialog;