import { useEffect, useState, useMemo } from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, CircularProgress, Typography, Box, Button, Snackbar, Alert, IconButton } from "@mui/material";
import axiosInstance from "../api/axiosInstance";
import AddAutosaveDialog from "./AddAutosaveDialog";
import { User, AutoSaveItem } from "../types/autoSave";
import { useWalletUnits } from "../hooks/useWalletUnits";
import { CustomSelect } from "./forms/CustomSelect";
import { CustomTextField } from "./forms/CustomTextField";
import { Search } from "@mui/icons-material";
import { useWalletDetails } from "../hooks/useWalletDetails";
import { useUserDetails } from "../hooks/useUserDetails";
import AutoSaveTransactionsTable from "./AutoSaveTransactionsTable"; 
import { Pagination } from "@mui/material";


const baseURL = process.env.REACT_APP_AUTOSAVE_API_BASE_URL;

const AutoSaveTable = () => {
const [users, setUsers] = useState<User[]>([]);
const [data, setData] = useState<AutoSaveItem[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [actionLoading, setActionLoading] = useState(false);
const [snackbar, setSnackbar] = useState<{ open: boolean, message: string, severity: 'success' | 'error' }>({
  open: false, message: '', severity: 'success'
});
const [openAutosaveDialog, setOpenAutosaveDialog] = useState(false);
const [page, setPage] = useState(1);
const [pageSize, setPageSize] = useState(10);
const [totalPages, setTotalPages] = useState(1);

const walletIds = useMemo(() =>
  data.flatMap(item => [item.source_wallet_id, item.destination_wallet_id]),
  [data]
);
const walletUnits = useWalletUnits(walletIds);

const walletDetails = useWalletDetails(walletIds);

const gscIds = useMemo(() => 
  data.map(item => walletDetails[item.source_wallet_id]?.gsc_id)
      .filter(Boolean) as string[],
  [data, walletDetails]
);

const userDetails = useUserDetails(gscIds);

  useEffect(() => {
    fetchData();
  }, [page, pageSize]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get(`${baseURL}/api/autosave/getAll`, {
        params: {
          page,
          pageSize
        }
      });
  
      const goals = response.data.data.goals?.data || [];
      const plans = response.data.data.plans?.data || [];
  
      setTotalPages(response.data.data.plans?.totalPages || 1); // Assuming pagination applies to plans
  
      const normalizedGoals: AutoSaveItem[] = goals.map((item: any) => ({
        ...item,
        type: "goal"
      }));
      const normalizedPlans: AutoSaveItem[] = plans.map((item: any) => ({
        ...item,
        type: "plan"
      }));
  
      setData([...normalizedGoals, ...normalizedPlans]);
    } catch (error: any) {
      console.error("Error fetching autosave data:", error);
      setError("Failed to fetch autosave data");
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const userResponse = await axiosInstance.get<{ users: User[], totalUser: number}>('/api/user/all', {
          params: {
            role:"user"
          }
        });
        const filteredUsers = userResponse.data.users.filter(user => user.role !== 'admin');

        setUsers(filteredUsers);
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleSaveMetal = async () => {
    setActionLoading(true);
    try {
      await axiosInstance.post(`${baseURL}/api/autosave/saveMetal`);

      // Optional: Wait 1 second before refreshing
      setTimeout(() => {
        fetchData();
      }, 1000);

      setSnackbar({
        open: true,
        message: 'Metal autosave triggered successfully.',
        severity: 'success'
      });
    } catch (error) {
      console.error("Error triggering saveMetal:", error);
      setSnackbar({
        open: true,
        message: 'Failed to trigger metal autosave.',
        severity: 'error'
      });
    } finally {
      setActionLoading(false);
    }
  };

  console.log("Data:", data);

  if (loading) return <CircularProgress />;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <>
      {/* Action Button */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Button variant="contained" onClick={handleSaveMetal} disabled={actionLoading}>
          {actionLoading ? 'Processing...' : 'Trigger Metal Save'}
        </Button>
        <Button
          sx={{
            backgroundColor: "#B8860B",
            color: "white"
          }}
          onClick={() => setOpenAutosaveDialog(true)}
        >Create Autosave</Button>
      </Box>

      <Box sx={{
        display: "flex",
        gap: 2
      }}>
        <CustomSelect
          name={""}
          label={"Mode"}
          value={""}
          options={[
            { label: "Goal Mode", value: "goal" },
            { label: "Plan Mode", value: "plan" },
          ]}
          onChange={function (e: import("@mui/material").SelectChangeEvent<string>): void {
            throw new Error("Function not implemented.");
          }}
        />
        <CustomSelect
          name={""}
          label={"Status"}
          value={""}
          options={[
            { label: "Active", value: "active" },
            { label: "Inactive", value: "inactive" },
          ]}
          onChange={function (e: import("@mui/material").SelectChangeEvent<string>): void {
            throw new Error("Function not implemented.");
          }}
        />
        <CustomTextField
          name={""}
          label={"Plan Name"}
          value={""}
          onChange={function (e: React.ChangeEvent<HTMLInputElement>): void {
            throw new Error("Function not implemented.");
          }}
        />
        <CustomTextField
          name={""}
          label={"Plan Id"}
          value={""}
          onChange={function (e: React.ChangeEvent<HTMLInputElement>): void {
            throw new Error("Function not implemented.");
          }}
        />
        <CustomTextField
          name={""}
          label={"Source Wallet Id"}
          value={""}
          onChange={function (e: React.ChangeEvent<HTMLInputElement>): void {
            throw new Error("Function not implemented.");
          }}
        />
        <CustomTextField
          name={""}
          label={"Destination Wallet Id"}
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
              <TableCell>GSC ID</TableCell>
              <TableCell>Username</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Plan Name</TableCell>
              <TableCell>Plan ID</TableCell>
              <TableCell>Source Wallet</TableCell>
              <TableCell>Destination Wallet</TableCell>
               {/* Target Amount If it's a goal, Source Amount if it's a plan */}
               <TableCell> Source/Target Amount</TableCell> 
              <TableCell>Frequency</TableCell>
              <TableCell>Remaining</TableCell>
              <TableCell>Total Collected</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((item, index) => {
              const sourceWallet = walletDetails[item.source_wallet_id];
              const gscId = sourceWallet?.gsc_id;
              const username = gscId ? userDetails[gscId]?.username : 'N/A';
              return (
              <TableRow key={index}>
                <TableCell>{gscId || 'N/A'}</TableCell>
                <TableCell>{username}</TableCell>
                <TableCell>{item.type}</TableCell>
                <TableCell>{item.plan_name}</TableCell>
                <TableCell>{item.plan_id}</TableCell>
                {/* <TableCell>{item.source_wallet_id}</TableCell>
                <TableCell>{item.destination_wallet_id}</TableCell> */}
                <TableCell>
                  {item.source_wallet_id} ({walletUnits[item.source_wallet_id] || 'N/A'})
                </TableCell>
                <TableCell>
                  {item.destination_wallet_id} ({walletUnits[item.destination_wallet_id] || 'N/A'})
                </TableCell>

                 <TableCell>
                  {item.plan_id.startsWith('GOAL') ? item.target_amount : item.source_amount}
                </TableCell>
                <TableCell>{item.frequency}</TableCell>
                <TableCell>{item.remaining_frequency}</TableCell>
                <TableCell>{item.total_collect}</TableCell>
                <TableCell>{item.status}</TableCell>
              </TableRow>
              )
      })}
          </TableBody>
        </Table>
      </TableContainer>
      <Box display="flex" justifyContent="center" mt={2}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={(event, value) => setPage(value)}
          color="primary"
        /></Box>

      <AddAutosaveDialog
        open={openAutosaveDialog}
        onClose={() => setOpenAutosaveDialog(false)}
        onCreate={() => {
          console.log('Create Autosave');
          setOpenAutosaveDialog(false);
          fetchData();
        }}
        users={users}
      />

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>

      <AutoSaveTransactionsTable/>
    </>
  );
};

export default AutoSaveTable;
