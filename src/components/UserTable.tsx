import { useEffect, useState } from "react";
import axios from "axios";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Typography,
  Button,
  Box
} from "@mui/material";

interface User {
  gsc_id: string;
  username: string;
  email: string;
  phone_number: string;
  first_name: string;
  last_name: string;
  role: string;
  status: string;
  last_login_at: string | null;
  created_at: string;
  email_verified_at: string | null;
  phone_verified_at: string | null;
  two_factor_enabled: boolean;
}

interface ApiResponse {
  totalUser: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  user: User[];
}

const baseURL = process.env.REACT_APP_AUTOSAVE_API_BASE_URL;

const UserTable = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 10;

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const response = await axios.get<ApiResponse>(
          `${baseURL}/api/user?page=${page}&pageSize=${pageSize}`
        );
        setUsers(response.data.user);
        setTotalPages(response.data.totalPages);
        setError("");
      } catch (err) {
        console.error("Error fetching users:", err);
        setError("Failed to load user data");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [page]);

  const formatDate = (dateString: string | null) => {
    return dateString ? new Date(dateString).toLocaleDateString() : "N/A";
  };

  if (loading) return <CircularProgress />;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>GSC ID</TableCell>
              <TableCell>Username</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Last Login</TableCell>
              <TableCell>Created At</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.gsc_id}>
                <TableCell>{user.gsc_id}</TableCell>
                <TableCell>{user.username}</TableCell>
                <TableCell>{`${user.first_name} ${user.last_name}`}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.phone_number}</TableCell>
                <TableCell>{user.role}</TableCell>
                <TableCell>{user.status}</TableCell>
                <TableCell>{formatDate(user.last_login_at)}</TableCell>
                <TableCell>{formatDate(user.created_at)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination Controls */}
      <Box display="flex" justifyContent="center" mt={2} gap={2}>
        <Button
          variant="contained"
          disabled={page === 1}
          onClick={() => setPage(p => Math.max(p - 1, 1))}
        >
          Previous
        </Button>
        <Typography variant="body1">
          Page {page} of {totalPages}
        </Typography>
        <Button
          variant="contained"
          disabled={page >= totalPages}
          onClick={() => setPage(p => p + 1)}
        >
          Next
        </Button>
      </Box>
    </>
  );
};

export default UserTable;