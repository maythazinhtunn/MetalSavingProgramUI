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
  Button
} from '@mui/material';
import axiosInstance from '../api/axiosInstance';
import AddAdminDialog from './AddAdminDialog';
import { Delete, Edit, Search } from '@mui/icons-material';
import { CustomSelect } from './forms/CustomSelect';
import { CustomTextField } from './forms/CustomTextField';

const getInitials = (first: string, last: string, username: string) => {
  if (first && last) return `${first[0]}${last[0]}`.toUpperCase();
  return username?.slice(0, 2).toUpperCase();
};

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
}

const AdminTable = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [openNewUserDialog, setOpenNewUserDialog] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null); // 👈 added for role-based rendering

  // Fetch role from localStorage on mount
  useEffect(() => {
    const role = localStorage.getItem('userRole');
    setUserRole(role);
  }, []);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const userResponse = await axiosInstance.get<{ user: User[], totalUser: number }>('/api/user');
        const filteredAdmins = userResponse.data.user
          .filter(user => user.role === 'admin' || user.role === 'superadmin')
          .sort((a, b) => a.gsc_id.localeCompare(b.gsc_id));
        setTotalUsers(filteredAdmins.length);
        setUsers(filteredAdmins);
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <Box sx={{ width: '100%' }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: "space-between",
          alignItems: "center",
          pb: 2
        }}
      >
        <Typography sx={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
          Total Backoffice Admin - {totalUsers}
        </Typography>

        {userRole === 'superadmin' && (
          <Button
            sx={{
              backgroundColor: "#B8860B",
              color: "white",
              '&:hover': { backgroundColor: '#DAA520' }
            }}
            onClick={() => setOpenNewUserDialog(true)}
          >
            Add New Admin
          </Button>
        )}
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
                  <TableRow key={user.gsc_id}>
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

      <AddAdminDialog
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

export default AdminTable;
