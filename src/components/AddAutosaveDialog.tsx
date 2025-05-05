import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  Box,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';
import dayjs, { Dayjs } from 'dayjs';
import SwapVertIcon from '@mui/icons-material/SwapVert';
import axiosInstance from '../api/axiosInstance';

interface AddAutosaveDialogProps {
  open: boolean;
  onClose: () => void;
  onCreate: () => void;
  users: User[],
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

const radioButtonStyle = {
  color: '#B8860B',
  '&.Mui-checked': {
    color: '#B8860B',
  },
};

interface Wallet {
  wallet_id: string;
  gsc_id: string;
  wallet_name: string;
  unit: string;
  balance: string;
  update_admin_id?: string;
  wallet_status: string;
  kyc_status: string;
  created_at: string;
  updated_at: string;
}

interface User {
  gsc_id: string;
  username: string;
  email: string;
  phone_number: string;
  first_name: string;
  last_name: string;
  profile_picture: string | null;
  role: string;
  status: string;
  wallets: Wallet[];
}

const AddAutosaveDialog: React.FC<AddAutosaveDialogProps> = ({ open, onClose, onCreate, users }) => {
  const [user, setUser] = useState<User>();
  const [walletLoading, setWalletLoading] = useState<boolean>(false);
  const [wallets, setWallets] = useState<Wallet[]>([]);
  const [mode, setMode] = useState<'plan' | 'goal'>('plan');
  const [planName, setPlanName] = useState('');
  const [sourceWallet, setSourceWallet] = useState('');
  const [destinationWallet, setDestinationWallet] = useState('');
  const [sourceAmount, setSourceAmount] = useState('');
  const [destinationAmount, setDestinationAmount] = useState('');
  const [sourceUnit, setSourceUnit] = useState<'gm' | 'oz'>('gm');
  const [destinationUnit, setDestinationUnit] = useState<'gm' | 'oz'>('gm');
  const [startDate, setStartDate] = useState<Dayjs | null>(dayjs());
  const [endDate, setEndDate] = useState<Dayjs | null>(dayjs());
  const [frequency, setFrequency] = useState(0);
  const [autosaveLoading, setAutosaveLoading] = useState<boolean>(false);

  const selectedSourceWallet = wallets.find((w) => w.wallet_id === sourceWallet);
  const selectedDestinationWallet = wallets.find((w) => w.wallet_id === destinationWallet);

  const handleUserClick = async (user: User) => {
    try {
      setWalletLoading(true);
      const walletResponse = await axiosInstance.get<{ data: Wallet[] }>(`/api/wallets/user/${user.gsc_id}`);
      setWallets(walletResponse.data.data);
    } catch (error) {
      console.error('Error fetching user wallets:', error);
    } finally {
      setWalletLoading(false);
    }
  };

  const handleConvert = () => {
    // Swap wallets
    const tempWallet = sourceWallet;
    setSourceWallet(destinationWallet);
    setDestinationWallet(tempWallet);

    // Swap amounts
    const tempAmount = sourceAmount;
    setSourceAmount(destinationAmount);
    setDestinationAmount(tempAmount);

    // Swap units
    const tempUnit = sourceUnit;
    setSourceUnit(destinationUnit);
    setDestinationUnit(tempUnit);
  };

  const getWeekdaysBetween = (start: dayjs.Dayjs, end: dayjs.Dayjs): number => {
    let count = 0;
    let current = start.startOf('day');

    while (current.isBefore(end, 'day') || current.isSame(end, 'day')) {
      const day = current.day();
      if (day !== 0 && day !== 6) {
        count++; // Monday to Friday
      }
      current = current.add(1, 'day');
    }

    return count;
  };

  useEffect(() => {
    if (startDate && endDate && dayjs(startDate).isBefore(endDate)) {
      const weekdays = getWeekdaysBetween(dayjs(startDate), dayjs(endDate));
      setFrequency(weekdays);
    }
  }, [startDate, endDate]);

  const handleCreate = async () => {
    try {
      setAutosaveLoading(true);
      const body = mode === "plan" ?
        {
          plan_name: planName,
          source_wallet_id: selectedSourceWallet?.wallet_id,
          source_amount: Number(sourceAmount),
          destination_wallet_id: selectedDestinationWallet?.wallet_id,
          start_date: startDate?.toISOString(),
          end_date: endDate?.toISOString(),
          frequency: frequency,
          gsc_id: user?.gsc_id
        } :
        {
          plan_name: planName,
          source_wallet_id: selectedSourceWallet?.wallet_id,
          destination_wallet_id: selectedDestinationWallet?.wallet_id,
          target_amount: Number(destinationAmount),
          start_date: startDate?.toISOString(),
          end_date: endDate?.toISOString(),
          frequency: frequency,
          remaining_frequency: frequency,
          gsc_id: user?.gsc_id
        };

      const endpoint = mode === "plan"
        ? `/api/autosave/createAutoSavePlanMode`
        : `/api/autosave/createAutoSaveGoalMode`;

      const walletResponse = await axiosInstance.post<{
        data: {
          result: boolean,
          message: string,
        }
      }>(endpoint, body);

      console.log(walletResponse.data);

      onCreate();

    } catch (error) {
      console.error('Error creating autosave:', error);
    } finally {
      setAutosaveLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle color='#B8860B'>Create Autosave</DialogTitle>
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, py: 5 }}>

        {/* User Selection */}
        <FormControl fullWidth sx={dropdownStyle}>
          <InputLabel id="user-label">User</InputLabel>
          <Select
            labelId="user-label"
            value={user}
            label="User"
            onChange={(e) => {
              const selectedUser = users.find((u) => u.gsc_id === e.target.value);
              setUser(selectedUser);
              if (selectedUser) {
                if (selectedUser !== user) {
                  setSourceWallet("");
                  setDestinationWallet("");
                }
                handleUserClick(selectedUser);
              }
            }}
          >
            {users.map((user) => (
              <MenuItem key={user.gsc_id} value={user.gsc_id}>{user.first_name} {user.last_name} ({user.username})</MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Mode Selection */}
        <FormControl fullWidth sx={dropdownStyle}>
          <InputLabel id="mode-label">Mode</InputLabel>
          <Select
            labelId="mode-label"
            value={mode}
            label="Mode"
            onChange={(e) => setMode(e.target.value as 'plan' | 'goal')}
          >
            <MenuItem value="plan">Plan Mode</MenuItem>
            <MenuItem value="goal">Goal Mode</MenuItem>
          </Select>
        </FormControl>

        {/* Plan Name */}
        <TextField
          label="Plan Name"
          type="text"
          fullWidth
          value={planName}
          onChange={(e) => setPlanName(e.target.value)}
          sx={inputStyle}
        />

        {/* Source Wallet */}
        <FormControl fullWidth sx={dropdownStyle}>
          <InputLabel id="source-wallet-label">Source Wallet</InputLabel>
          <Select
            labelId="source-wallet-label"
            value={sourceWallet}
            label="Source Wallet"
            onChange={(e) => setSourceWallet(e.target.value)}
            disabled={walletLoading}
          >
            {walletLoading ? (
              <MenuItem disabled>
                Loading wallets...
              </MenuItem>
            ) : (
              wallets
                .filter((wallet) => wallet.wallet_id !== destinationWallet)
                .map((wallet) => (
                  <MenuItem key={wallet.wallet_id} value={wallet.wallet_id}>
                    {wallet.wallet_name} ({wallet.balance})
                  </MenuItem>
                ))
            )}
          </Select>
        </FormControl>

        {/* Plan Mode - Amount + Unit (if metal) */}
        {mode === 'plan' && (
          <>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <TextField
                label="Amount"
                type="number"
                fullWidth
                value={sourceAmount}
                onChange={(e) => setSourceAmount(e.target.value)}
                sx={inputStyle}
              />
              {selectedSourceWallet?.unit === "XAU" || selectedSourceWallet?.unit === "XAG" || selectedSourceWallet?.unit === "XPT" && (
                <RadioGroup
                  row
                  value={sourceUnit}
                  onChange={(e) => setSourceUnit(e.target.value as 'gm' | 'oz')}
                >
                  <FormControlLabel value="gm" control={<Radio sx={radioButtonStyle} />} label="gm" />
                  <FormControlLabel value="oz" control={<Radio sx={radioButtonStyle} />} label="oz" />
                </RadioGroup>
              )}
            </Box>
          </>
        )}

        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Button
            onClick={handleConvert}
            startIcon={<SwapVertIcon />}
            sx={{
              width: '30%',
              backgroundColor: '#B8860B',
              color: '#FFFFFF',
              '&:hover': {
                backgroundColor: '#A9740A',
              },
              textTransform: 'none',
            }}
          >
            Swap Values
          </Button>
        </Box>

        {/* Destination Wallet */}
        <FormControl fullWidth sx={dropdownStyle}>
          <InputLabel id="destination-wallet-label">Destination Wallet</InputLabel>
          <Select
            labelId="destination-wallet-label"
            value={destinationWallet}
            label="Destination Wallet"
            onChange={(e) => setDestinationWallet(e.target.value)}
            disabled={walletLoading}
          >
            {walletLoading ? (
              <MenuItem disabled>
                Loading wallets...
              </MenuItem>
            ) : (
              wallets
                .filter((wallet) => wallet.wallet_id !== sourceWallet)
                .map((wallet) => (
                  <MenuItem key={wallet.wallet_id} value={wallet.wallet_id}>
                    {wallet.wallet_name} ({wallet.balance})
                  </MenuItem>
                ))
            )}
          </Select>
        </FormControl>

        {/* Goal Mode - Amount + Unit */}
        {mode === 'goal' && (
          <>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <TextField
                label="Amount"
                type="number"
                fullWidth
                value={destinationAmount}
                onChange={(e) => setDestinationAmount(e.target.value)}
                sx={inputStyle}
              />
              {selectedDestinationWallet?.unit === "XAU" || selectedDestinationWallet?.unit === "XAG" || selectedDestinationWallet?.unit === "XPT" && (
                <RadioGroup
                  row
                  value={destinationUnit}
                  onChange={(e) => setDestinationUnit(e.target.value as 'gm' | 'oz')}
                >
                  <FormControlLabel value="gm" control={<Radio sx={radioButtonStyle} />} label="gm" />
                  <FormControlLabel value="oz" control={<Radio sx={radioButtonStyle} />} label="oz" />
                </RadioGroup>
              )}
            </Box>
          </>
        )}

        <Box sx={{ display: "flex", gap: 2 }}>
          {/* Start Date */}
          <DatePicker
            sx={{ width: "100%" }}
            label="Start Date"
            value={startDate}
            onChange={(newValue) => setStartDate(newValue)}
            shouldDisableDate={(date) => {
              const day = dayjs(date).day();
              return day === 0 || day === 6;
            }}
            slotProps={{
              textField: {
                fullWidth: true,
                sx: {
                  '& label.Mui-focused': {
                    color: '#B8860B',
                  },
                  '& .MuiOutlinedInput-root': {
                    '&.Mui-focused fieldset': {
                      borderColor: '#B8860B',
                    },
                  },
                },
              },
            }}
          />

          {/* End Date */}
          <DatePicker
            sx={{ width: "100%" }}
            label="End Date"
            value={endDate}
            onChange={(newValue) => setEndDate(newValue)}
            shouldDisableDate={(date) => {
              const day = dayjs(date).day();
              return day === 0 || day === 6;
            }}
            slotProps={{
              textField: {
                fullWidth: true,
                sx: {
                  '& label.Mui-focused': {
                    color: '#B8860B',
                  },
                  '& .MuiOutlinedInput-root': {
                    '&.Mui-focused fieldset': {
                      borderColor: '#B8860B',
                    },
                  },
                },
              },
            }}
          />
        </Box>

        {/* Frequency */}
        <TextField
          label="Frequency"
          fullWidth
          value={frequency}
          onChange={(e) => setFrequency(Number(e.target.value))}
          sx={inputStyle}
        />

        <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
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
            onClick={handleCreate}
            variant="contained"
            sx={{
              backgroundColor: '#B8860B',
              color: 'white',
              '&:hover': {
                backgroundColor: '#DAA520',
              }
            }}
          >
            Create
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default AddAutosaveDialog;
