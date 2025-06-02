//Morning Call - User Details Page
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Box, Typography, Button, CircularProgress, Paper, Chip } from "@mui/material";
import axiosInstance from "../api/axiosInstance";
import { User } from "../types/formTypes";
import DetailItem from "../components/DetailItem";
import UserTransactionsTable from "../components/UserTransactionsTable";

const UserDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        setLoading(true);
        const response = await axiosInstance.get<User>(
          `${process.env.REACT_APP_MORNING_CALL_API_BASE_URL}/users/id/${id}`
        );
        setUser(response.data);
        setError("");
      } catch (err) {
        setError("Failed to load user data");
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [id]);

  if (loading) return <CircularProgress />;
  if (error) return <Typography color="error">{error}</Typography>;
  if (!user) return null;

  return (
    <Box sx={{ p: 4 }}>
      <Button
        variant="outlined"
        onClick={() => navigate(-1)}
        sx={{ mb: 3 }}
      >
        Back to User Management
      </Button>

      <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
        <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
          User Details - {user.name}
        </Typography>

        <Box sx={{ 
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
          gap: 4,
          width: '100%'
        }}>
          {/* Left Column */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Box>
              <Typography variant="h6" gutterBottom sx={{ color: "primary.main" }}>
                Basic Information
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <DetailItem label="GSC ID" value={user.gsc_id} />
                <DetailItem label="Email" value={user.email} />
                <DetailItem label="Phone" value={user.phone_no} />
                <DetailItem label="WhatsApp" value={user.whatsapp_no} />
                <DetailItem label="Language" value={user.language} />
                <DetailItem label="Timezone" value={user.timezone} />
              </Box>
            </Box>

            <Box>
              <Typography variant="h6" gutterBottom sx={{ color: "primary.main" }}>
                Preferences
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <DetailItem label="Currencies" value={user.currency.join(", ")} />
                <DetailItem label="Units" value={user.unit.join(", ")} />
                <DetailItem label="Metal Types" value={user.metal_type.join(", ")} />
              </Box>
            </Box>
          </Box>

          {/* Right Column */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Box>
              <Typography variant="h6" gutterBottom sx={{ color: "primary.main" }}>
                Status & Registration
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <DetailItem label="Status" value={
                  <Chip 
                    label={user.status} 
                    color={user.status === "active" ? "success" : "error"} 
                    size="small" 
                  />
                } />
                <DetailItem label="WhatsApp Registration" value={user.whatsapp_registration ? "Enabled" : "Disabled"} />
                <DetailItem label="Email Registration" value={user.email_registration ? "Enabled" : "Disabled"} />
              </Box>
            </Box>

            <Box>
              <Typography variant="h6" gutterBottom sx={{ color: "primary.main" }}>
                Usage & Subscription
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <DetailItem label="Error Count" value={user.error_count} />
                <DetailItem label="Query Count" value={user.query_count} />
                <DetailItem label="Cooldown" value={
                  user.cooldown ? new Date(user.cooldown).toLocaleString() : 'N/A'
                } />
                <DetailItem label="Plan ID" value={user.plan_id || 'N/A'} />
                <DetailItem label="Subscription Period" value={
                  user.start_date && user.end_date 
                    ? `${new Date(user.start_date).toLocaleDateString()} - ${new Date(user.end_date).toLocaleDateString()}`
                    : 'N/A'
                } />
              </Box>
            </Box>
          </Box>
        </Box>
      </Paper>
      <UserTransactionsTable userName={user.name} />
    </Box>
  );
};

export default UserDetailsPage;