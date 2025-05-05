import { useState, useEffect } from "react";
import { Button, Box, Modal, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, CircularProgress, IconButton, } from "@mui/material";
import axiosInstance from "../api/axiosInstance";
import MorningCallSubscriptionForm from "../components/forms/MorningCallSubscriptionForm";
import EditIcon from "@mui/icons-material/Edit";
import { User, ApiResponse } from "../types/formTypes";
import { ToastContainer } from "react-toastify";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import ConfirmationDialog from "../components/modalBox/ConfirmationDialog";
import PaginationControls from "../components/pagination/PaginationControls";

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

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedStatusUser, setSelectedStatusUser] = useState<User | null>(
    null
  );

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axiosInstance.get<ApiResponse>(
          `${process.env.REACT_APP_MORNING_CALL_API_BASE_URL}/users/`,
          {
            params: { page, pageSize },
          }
        );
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

  const handleStatusChangeClick = (user: User) => {
    setSelectedStatusUser(user);
    setConfirmOpen(true);
  };

  const handleConfirmStatusChange = async () => {
    if (!selectedStatusUser) return;

    try {
      const newStatus =
        selectedStatusUser.status === "active" ? "inactive" : "active";
      await axiosInstance.put(
        `${process.env.REACT_APP_MORNING_CALL_API_BASE_URL}/users/id/${selectedStatusUser.id}`,
        {
          ...selectedStatusUser,
          status: newStatus,
        }
      );
      toast.success(`Status changed to ${newStatus}`);
      setNeedsRefresh(true);
    } catch (error) {
      toast.error("Failed to update status");
    } finally {
      setConfirmOpen(false);
      setSelectedStatusUser(null);
    }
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
              {/* <TableRow sx={{ '& > *': { textAlign: 'center' } }}> */}
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Currency</TableCell>
                <TableCell>Unit</TableCell>
                <TableCell>Metal Type</TableCell>
                <TableCell align="center">Status</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user, index) => (
                <TableRow key={user.id}>
                  <TableCell>{(page - 1) * pageSize + index + 1}</TableCell>
                  <TableCell>{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.currency.join(", ")}</TableCell>
                  <TableCell>{user.unit.join(", ")}</TableCell>
                  <TableCell>{user.metal_type.join(", ")}</TableCell>
                  <TableCell>
                    <Button
                      variant="contained"
                      color={user.status === "active" ? "success" : "error"}
                      size="small"
                      onClick={() => handleStatusChangeClick(user)}
                      sx={{
                        minWidth: 100,
                        textTransform: "capitalize",
                      }}
                    >
                      {user.status}
                    </Button>
                  </TableCell>
                  <TableCell>
                    <Box
                      sx={{ display: "flex", gap: 1, justifyContent: "center" }}
                    >
                      <IconButton
                        color="primary"
                        onClick={() => handleEdit(user)}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        component={Link}
                        to={`/user-management/${user.id}`}
                      >
                        <VisibilityIcon />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <ConfirmationDialog
          open={confirmOpen}
          title="Confirm Status Change"
          message={
            selectedStatusUser
              ? `Are you sure you want to change status for ${
                  selectedStatusUser.name
                } to ${
                  selectedStatusUser.status === "active" ? "Inactive" : "Active"
                }?`
              : ""
          }
          onConfirm={handleConfirmStatusChange}
          onCancel={() => setConfirmOpen(false)}
        />

        <PaginationControls
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </Box>
    </div>
  );
};

export default MorningCallUserTable;
