import { useState, useEffect } from "react";
import { Button, Box, Modal, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, CircularProgress, IconButton, } from "@mui/material";
import axiosInstance from "../api/axiosInstance";
import MorningCallSubscriptionForm from "../components/forms/MorningCallSubscriptionForm";
import EditIcon from "@mui/icons-material/Edit";
import { User, ApiResponse } from "../types/formTypes";
import { ToastContainer } from "react-toastify";

const MorningCallUserTable = () => {
  const [open, setOpen] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [needsRefresh, setNeedsRefresh] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 10;

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axiosInstance.get<ApiResponse>(
          `${process.env.REACT_APP_MORNING_CALL_API_BASE_URL}/users/`,
          {
            params: { page, pageSize },
          }
        );
        // setUsers(response.data.transactions);
        setUsers(
          response.data.transactions.map((user) => ({
            ...user,
            language:
              user.language.charAt(0).toUpperCase() +
              user.language.slice(1).toLowerCase(),
          }))
        );
        setTotalPages(response.data.totalPages);
        setLoading(false);
        setNeedsRefresh(false);
      } catch (err) {
        setError("Failed to fetch users");
        setLoading(false);
      }
    };

    fetchUsers();
  }, [page, needsRefresh]);

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setOpen(true);
  };

  const handleOpen = () => {
    setSelectedUser(null);
    setOpen(true);
  };

  const handleSuccess = () => {
    setNeedsRefresh(true);
    handleClose();
  };

  const handleClose = () => setOpen(false);

  if (loading) return <CircularProgress />;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <div>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <Box sx={{ p: 3 }}>
        {/* Header with title and button */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="h6">Morning Call Users</Typography>
          <Button variant="contained" onClick={handleOpen}>
            + Register New User
          </Button>
        </Box>

        {/* Modal Popup for the form */}
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="registration-modal"
          aria-describedby="registration-form"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Box
            sx={{
              width: "80%",
              maxWidth: 900,
              maxHeight: "90vh",
              overflow: "auto",
              bgcolor: "background.paper",
              boxShadow: 24,
              p: 4,
              borderRadius: 1,
            }}
          >
            <MorningCallSubscriptionForm
              initialData={selectedUser || undefined}
              isEdit={!!selectedUser}
              onSuccess={handleSuccess}
              onClose={handleClose}
            />
            <Box sx={{ mt: 2, display: "flex", justifyContent: "flex-end" }}>
              <Button variant="outlined" onClick={handleClose}>
                Close
              </Button>
            </Box>
          </Box>
        </Modal>

        {/* Users Table */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>WhatsApp</TableCell>
                <TableCell>Currency</TableCell>
                <TableCell>Unit</TableCell>
                <TableCell>Metal Type</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user, index) => (
                <TableRow key={user.id}>
                  <TableCell>{(page - 1) * pageSize + index + 1}</TableCell>
                  <TableCell>{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.phone_no}</TableCell>
                  <TableCell>{user.whatsapp_no}</TableCell>
                  <TableCell>{user.currency.join(", ")}</TableCell>
                  <TableCell>{user.unit.join(", ")}</TableCell>
                  <TableCell>{user.metal_type.join(", ")}</TableCell>
                  <TableCell>{user.status}</TableCell>
                  <TableCell>
                    <IconButton
                      color="primary"
                      onClick={() => handleEdit(user)}
                    >
                      <EditIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Pagination */}
        <Box sx={{ display: "flex", justifyContent: "center", mt: 2, gap: 2 }}>
          <Button
            variant="outlined"
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </Button>
          <Typography sx={{ mx: 2 }}>
            Page {page} of {totalPages}
          </Typography>
          <Button
            variant="outlined"
            disabled={page === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </Button>
        </Box>
      </Box>
    </div>
  );
};

export default MorningCallUserTable;
