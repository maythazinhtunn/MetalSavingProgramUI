import React, { useEffect, useState } from 'react';
import {
  Avatar,
  Box,
  Collapse,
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
} from '@mui/material';
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';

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

const UserTable = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [openRows, setOpenRows] = useState<{ [key: string]: boolean }>({});
  const [loading, setLoading] = useState<boolean>(true); // Loading state

  const toggleRow = (gsc_id: string) => {
    setOpenRows((prev) => ({ ...prev, [gsc_id]: !prev[gsc_id] }));
  };

  // Fetch Users from API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const userResponse = await fetch('https://uat-api.goldpluscapital.com/api/user');
        const userData = await userResponse.json();

        const usersWithWallets = await Promise.all(
          userData.user.map(async (user: any) => {
            const walletResponse = await fetch('https://uat-api.goldpluscapital.com/api/wallets');
            const walletData = await walletResponse.json();

            // Filter wallets for the current user
            const userWallets = walletData.wallets.filter(
              (wallet: any) => wallet.gsc_id === user.gsc_id
            );

            return {
              ...user,
              wallets: userWallets,
            };
          })
        );

        setUsers(usersWithWallets);
        setLoading(false); // Data is loaded
      } catch (error) {
        console.error('Error fetching users or wallets:', error);
        setLoading(false); // In case of an error, stop the loader
      }
    };

    fetchUsers();
  }, []);

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Profile</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Phone</TableCell>
            <TableCell>Role</TableCell>
            <TableCell>Status</TableCell>
            <TableCell />
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            // Skeleton loader for each row when loading
            Array.from({ length: 5 }).map((_, index) => (
              <TableRow key={index}>
                <TableCell>
                  <Skeleton variant="circular" width={40} height={40} />
                  <Skeleton width="100px" />
                </TableCell>
                <TableCell>
                  <Skeleton width="200px" />
                </TableCell>
                <TableCell>
                  <Skeleton width="150px" />
                </TableCell>
                <TableCell>
                  <Skeleton width="100px" />
                </TableCell>
                <TableCell>
                  <Skeleton width="80px" />
                </TableCell>
                <TableCell>
                  <Skeleton variant="rectangular" width={40} height={40} />
                </TableCell>
              </TableRow>
            ))
          ) : (
            users.map((user) => {
              const isOpen = openRows[user.gsc_id] || false;
              const name = user.first_name && user.last_name
                ? `${user.first_name} ${user.last_name}`
                : user.username;

              return (
                <React.Fragment key={user.gsc_id}>
                  <TableRow>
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
                    <TableCell>
                      <IconButton onClick={() => toggleRow(user.gsc_id)}>
                        {isOpen ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                      </IconButton>
                    </TableCell>
                  </TableRow>

                  {/* Wallet Row */}
                  <TableRow>
                    <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
                      <Collapse in={isOpen} timeout="auto" unmountOnExit>
                        <Box margin={2}>
                          <Typography variant="subtitle1" gutterBottom>
                            Wallets
                          </Typography>
                          <Table size="small">
                            <TableHead>
                              <TableRow>
                                <TableCell>Wallet Name</TableCell>
                                <TableCell>Unit</TableCell>
                                <TableCell>Balance</TableCell>
                                <TableCell>Wallet Status</TableCell>
                                <TableCell>KYC Status</TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {user.wallets.map((wallet) => (
                                <TableRow key={wallet.wallet_id}>
                                  <TableCell>{wallet.wallet_name}</TableCell>
                                  <TableCell>{wallet.unit}</TableCell>
                                  <TableCell>{parseFloat(wallet.balance).toLocaleString()}</TableCell>
                                  <TableCell>{wallet.wallet_status}</TableCell>
                                  <TableCell>{wallet.kyc_status}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </Box>
                      </Collapse>
                    </TableCell>
                  </TableRow>
                </React.Fragment>
              );
            })
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default UserTable;
