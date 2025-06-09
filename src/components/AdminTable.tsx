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
import PaginationControls from './pagination/PaginationControls';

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
  const [userRole, setUserRole] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    setUserRole(role);
  }, []);

  const fetchAdmins = async (currentPage: number, currentPageSize: number) => {
    try {
      setLoading(true);
      const response = await axiosInstance.get<{ user: User[], totalUser: number, totalPages: number }>('/api/user', {
        params: {
          page: currentPage,
          pageSize: currentPageSize,
          role: ['admin', 'superadmin']
        }
      });

      const filtered = response.data.user
        .filter(user => user.role === 'admin' || user.role === 'superadmin')
        .sort((a, b) => a.gsc_id.localeCompare(b.gsc_id));

      setUsers(filtered);
      setTotalUsers(response.data.totalUser);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Error fetching admin users:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmins(page, pageSize);
  }, [page, pageSize]);

  return (
    <Box sx={{ width: '100%' }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" pb={2}>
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

      {/* Filters */}
      <Box display="flex" gap={2}>
        <CustomSelect
          name={""}
          label={"Status"}
          value={""}
          options={[
            { label: "Active", value: "active" },
            { label: "Pending", value: "pending" },
          ]}
          onChange={() => {}}
        />
        <CustomTextField name={""} label={"Name"} value={""} onChange={() => {}} />
        <CustomTextField name={""} label={"Email"} value={""} onChange={() => {}} />
        <CustomTextField name={""} label={"Phone"} value={""} onChange={() => {}} />
        <IconButton
          sx={{
            width: 50,
            height: 40,
            backgroundColor: 'primary.main',
            color: '#fff',
            borderRadius: 2,
            '&:hover': { backgroundColor: 'primary.dark' }
          }}
          onClick={() => { /* Add filter logic */ }}
        >
          <Search />
        </IconButton>
      </Box>

      {/* Table */}
      <TableContainer component={Paper} sx={{ mt: 2 }}>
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
                  <TableCell><Skeleton variant="circular" width={40} height={40} /></TableCell>
                  <TableCell><Skeleton width="200px" /></TableCell>
                  <TableCell><Skeleton width="150px" /></TableCell>
                  <TableCell><Skeleton width="100px" /></TableCell>
                  <TableCell><Skeleton width="80px" /></TableCell>
                  <TableCell><Skeleton width="100px" /></TableCell>
                </TableRow>
              ))
            ) : (
              users.map(user => {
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

      {/* Pagination */}
      <PaginationControls
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      {/* Dialog */}
      <AddAdminDialog
        open={openNewUserDialog}
        onClose={() => setOpenNewUserDialog(false)}
        onCreate={() => {
          setOpenNewUserDialog(false);
          fetchAdmins(page, pageSize);
        }}
      />
    </Box>
  );
};

export default AdminTable;
