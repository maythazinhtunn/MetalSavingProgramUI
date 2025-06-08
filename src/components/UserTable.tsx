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
  Divider,
  Button
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import axiosInstance from '../api/axiosInstance';
import AddUserDialog from './AddUserDialog';
import { Delete, Download, Edit, Search } from '@mui/icons-material';
import { downloadZipwithPassword } from './generateStatementPDF';
import { CustomSelect } from './forms/CustomSelect';
import { CustomTextField } from './forms/CustomTextField';
import PaginationControls from './pagination/PaginationControls';

const getInitials = (first: string, last: string, username: string) => {
  if (first && last) return `${first[0]}${last[0]}`.toUpperCase();
  return username?.slice(0, 2).toUpperCase();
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
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [walletLoading, setWalletLoading] = useState<boolean>(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [wallets, setWallets] = useState<Wallet[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const handleUserClick = async (user: User) => {
    try {
      setWalletLoading(true);
      setSelectedUser(user);
      setDrawerOpen(true);
      const walletResponse = await axiosInstance.get<{ data: Wallet[] }>(`/api/wallets/user/${user.gsc_id}`);
      setWallets(walletResponse.data.data);
    } catch (error) {
      console.error('Error fetching user wallets:', error);
    } finally {
      setWalletLoading(false);
    }
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    setSelectedUser(null);
  };

  const fetchUsers = async (currentPage: number, currentPageSize: number) => {
    try {
      setLoading(true);
      const userResponse = await axiosInstance.get<{ user: User[], totalUser: number, totalPages: number }>('/api/user', {
        params: { 
          page: currentPage, 
          pageSize: currentPageSize,
          role: 'user'   // <--- Add this filter param
        }
      });
  
      const sortedUsers = userResponse.data.user.filter(user => user.role === 'user').sort((a, b) => a.gsc_id.localeCompare(b.gsc_id));
      setUsers(sortedUsers);
      setTotalUsers(userResponse.data.totalUser);
      setTotalPages(userResponse.data.totalPages);
  
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchUsers(page, pageSize);
  }, [page, pageSize]);

  const [openNewUserDialog, setOpenNewUserDialog] = useState(false);

  return (
    <Box sx={{ display: 'flex', width: '100%' }}>
      <Box
        sx={{
          flex: 1,
          marginRight: drawerOpen ? '30%' : 0,
          transition: 'margin-right 0.3s ease',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: "space-between",
            alignItems: "center",
            pb: 2
          }}
        >
          <Typography sx={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
            {/* Total GSC Users - {totalUsers} */}
          </Typography>
          <Button
            sx={{
              backgroundColor: "#B8860B",
              color: "white"
            }}
            onClick={() => setOpenNewUserDialog(true)}
          >Add New User</Button>
        </Box>
        <Box sx={{
          display: "flex",
          gap: 2
        }}>
          <CustomSelect
            name={""}
            label={"Status"}
            value={""}
            options={[
              { label: "Active", value: "active" },
              { label: "Pending", value: "pending" },
            ]}
            onChange={function (e: import("@mui/material").SelectChangeEvent<string>): void {
              throw new Error("Function not implemented.");
            }}
          />
          <CustomTextField
            name={""}
            label={"Name"}
            value={""}
            onChange={function (e: React.ChangeEvent<HTMLInputElement>): void {
              throw new Error("Function not implemented.");
            }}
          />
          <CustomTextField
            name={""}
            label={"Email"}
            value={""}
            onChange={function (e: React.ChangeEvent<HTMLInputElement>): void {
              throw new Error("Function not implemented.");
            }}
          />
          <CustomTextField
            name={""}
            label={"Phone"}
            value={""}
            onChange={function (e: React.ChangeEvent<HTMLInputElement>): void {
              throw new Error("Function not implemented.");
            }}
          />
          <IconButton
            sx={{
              width: 50,
              height: 40,
              backgroundColor: 'primary.main',
              color: '#fff',
              borderRadius: 2,
              '&:hover': {
                backgroundColor: 'primary.dark',
              },
            }}
            onClick={() => {
              //
            }}
          >
            <Search />
          </IconButton>
        </Box>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Profile</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Action</TableCell>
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
                    <TableCell><Skeleton width="100px" /></TableCell>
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
                      <TableCell>
                        <Box display="flex" alignItems="center" gap={1}>
                          <IconButton onClick={downloadZipwithPassword} sx={{ color: '#0000FF' }}>
                            <Download />
                          </IconButton>
                          <IconButton sx={{ color: '#FF8C00' }}>
                            <Edit />
                          </IconButton>
                          <IconButton sx={{ color: '#D32F2F' }}>
                            <Delete />
                          </IconButton>
                        </Box>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <PaginationControls
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />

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
          {walletLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <Box key={i}>
                <WalletCardSkeleton />
              </Box>
            ))
          ) : wallets.length === 0 ? (
            <Box
              sx={{
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'grey.500',
                textAlign: 'center',
                minHeight: '200px',
              }}
            >
              <Typography variant="body1">No Wallet</Typography>
            </Box>
          ) : (
            wallets.map((wallet) => (
              <WalletCard
                key={wallet.wallet_id}
                name={wallet.wallet_name}
                balance={parseFloat(wallet.balance).toLocaleString()}
              />
            ))
          )}
        </Box>
      </Drawer>

      <AddUserDialog
        open={openNewUserDialog}
        onClose={() => setOpenNewUserDialog(false)}
        onCreate={() => {
          console.log('Create User');
          setOpenNewUserDialog(false);
        }}
      />
    </Box>
  );
};

const WalletCardSkeleton = () => (
  <Card
    elevation={3}
    sx={{
      backgroundColor: "#fff",
      borderRadius: 2,
      width: "100%",
      minHeight: 120,
    }}
  >
    <CardContent>
      <Skeleton variant="text" width="60%" height={30} />
      <Skeleton variant="text" width="40%" height={25} />
      <Skeleton variant="rectangular" width="50px" height={25} sx={{ mt: 1, borderRadius: 2 }} />
      <Skeleton variant="text" width="50%" height={20} sx={{ mt: 2 }} />
      <Skeleton variant="text" width="40%" height={20} />
      <Skeleton variant="rectangular" width={80} height={30} sx={{ mt: 1, borderRadius: 1 }} />
    </CardContent>
  </Card>
);

export default UserTable;
