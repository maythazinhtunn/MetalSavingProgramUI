import React, { useEffect, useState } from 'react';
import {
  Avatar,
  Box,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Skeleton,
  Drawer,
  Card,
  CardContent,
  Select,
  MenuItem,
  FormControl,
  Divider
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import axiosInstance from '../api/axiosInstance';

const getInitials = (first: string, last: string, username: string) => {
  if (first && last) return `${first[0]}${last[0]}`.toUpperCase();
  return username?.slice(0, 2).toUpperCase();
};

interface Wallet {
  wallet_id: string;
  wallet_name: string;
  unit: string;
  balance: string;
  wallet_status: string;
  kyc_status: string;
  gsc_id?: string;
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

const WalletCard = ({
  name,
  balance,
}: {
  name: string;
  balance: string;
}) => {
  const [currency, setCurrency] = useState('MYR');
  return (
    <Card
      elevation={3}
      sx={(theme) => ({
        backgroundColor: '#fff',
        borderRadius: 2,
        boxShadow: theme.shadows[5],
        width: '100%',
        minHeight: 120,
        mb: 2,
      })}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between">
          <Box>
            <Typography variant="subtitle1" fontWeight="bold">
              {name}
            </Typography>
            <Typography variant="h6" fontWeight="bold">
              {balance}
            </Typography>
            <Typography
              variant="body2"
              sx={(theme) => ({
                backgroundColor: theme.palette.primary.main,
                color: '#fff',
                borderRadius: 2,
                px: 1,
                py: 0.5,
                mt: 1,
                display: 'inline-block',
              })}
            >
              {name}
            </Typography>
          </Box>
          <Box textAlign="right">
            <Typography variant="body2" color="text.secondary">
              Asset Value
            </Typography>
            <Typography variant="body2">1452,856</Typography>
            <FormControl size="small" sx={{ mt: 2 }}>
              <Select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                <MenuItem value="MYR">MYR</MenuItem>
                <MenuItem value="USD">USD</MenuItem>
                <MenuItem value="SGD">SGD</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

const UserTable = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleUserClick = (user: User) => {
    setSelectedUser(user);
    setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    setSelectedUser(null);
  };

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const userResponse = await axiosInstance.get<{ user: User[] }>('/api/user');
        const walletResponse = await axiosInstance.get<{ wallets: Wallet[] }>('/api/wallets');

        const usersWithWallets = userResponse.data.user.map((user) => {
          const userWallets = walletResponse.data.wallets.filter(
            (wallet) => wallet.gsc_id === user.gsc_id
          );
          return { ...user, wallets: userWallets };
        });

        setUsers(usersWithWallets);
      } catch (error) {
        console.error('Error fetching users or wallets:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <Box sx={{ display: 'flex', width: '100%' }}>
      <Box
        sx={{
          flex: 1,
          marginRight: drawerOpen ? '30%' : 0,
          transition: 'margin-right 0.3s ease',
        }}
      >
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Profile</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                Array.from({ length: 5 }).map((_, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Skeleton variant="circular" width={40} height={40} />
                      <Skeleton width="100px" />
                    </TableCell>
                    <TableCell><Skeleton width="200px" /></TableCell>
                    <TableCell><Skeleton width="150px" /></TableCell>
                    <TableCell><Skeleton width="100px" /></TableCell>
                    <TableCell><Skeleton width="80px" /></TableCell>
                  </TableRow>
                ))
              ) : (
                users.map((user) => {
                  const name = user.first_name && user.last_name
                    ? `${user.first_name} ${user.last_name}`
                    : user.username;

                  return (
                    <TableRow key={user.gsc_id} hover onClick={() => handleUserClick(user)} sx={{ cursor: 'pointer' }}>
                      <TableCell>
                        <Box display="flex" alignItems="center" gap={1}>
                          <Avatar src={user.profile_picture || undefined}>
                            {!user.profile_picture && getInitials(user.first_name, user.last_name, user.username)}
                          </Avatar>
                          <Typography>{name}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>{user.phone_number}</TableCell>
                      <TableCell>{user.role}</TableCell>
                      <TableCell>{user.status}</TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={handleCloseDrawer}
        variant="persistent"
        PaperProps={{
          sx: {
            width: '25%',
            maxWidth: '400px',
            boxSizing: 'border-box',
            p: 2,
          },
        }}
      >
        <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h6">{selectedUser ? `${selectedUser.first_name} ${selectedUser.last_name}'s Wallets` : "Unknown Person's Wallets"}</Typography>
          <IconButton onClick={handleCloseDrawer}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider sx={{ my: 1 }} />
        <Box sx={{ overflowY: 'auto', maxHeight: 'calc(100vh - 80px)' }}>
          {selectedUser?.wallets.map((wallet) => (
            <WalletCard
              key={wallet.wallet_id}
              name={wallet.wallet_name}
              balance={parseFloat(wallet.balance).toLocaleString()}
            />
          ))}
        </Box>
      </Drawer>
    </Box>
  );
};

export default UserTable;
