import React, { useEffect, useState } from "react";
import {
  Box,
  Avatar,
  Typography,
  Paper,
  Divider,
  Skeleton,
} from "@mui/material";
import axiosInstance from "../api/axiosInstance";

type User = {
  gsc_id: string;
  username: string;
  email: string;
  phone_number: string;
  first_name: string;
  last_name: string;
  profile_picture: string | null;
  role: string;
  status: string;
  is_locked: boolean;
  two_factor_enabled: boolean;
  created_at: string;
  updated_at: string;
};

const UserProfile = () => {
  const [user, setUser] = useState<User>();
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        let gscId = "";
        const userString = localStorage.getItem("userInfo");
        if (userString) {
          const userInfo = JSON.parse(userString);
          gscId = userInfo.gsc_id;
        }
        const userResponse = await axiosInstance.get(
          "/api/user/" + gscId
        );
        setUser(userResponse.data);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserInfo();
  }, []);

  const renderRow = (label: string, value: string | number | boolean | null) => (
    <Box key={label} sx={{ py: 1 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="subtitle1" color="text.secondary">
          {label}
        </Typography>
        <Typography variant="subtitle1" fontWeight={500}>
          {String(value)}
        </Typography>
      </Box>
      <Divider sx={{ mt: 1.5 }} />
    </Box>
  );

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: "auto", mt: 4, borderRadius: 2 }}>
      {/* Avatar */}
      <Box sx={{ display: "flex", justifyContent: "center", mb: 4 }}>
        {loading ? (
          <Skeleton variant="circular" width={100} height={100} />
        ) : (
          <Avatar
            src={user?.profile_picture ?? undefined}
            alt={user?.username}
            sx={{
              width: 100,
              height: 100,
              fontSize: 40,
              border: "4px solid #B8860B",
              backgroundColor: "#FAF3DC",
              color: "#B8860B",
            }}
          >
            {user?.first_name[0]} {user?.last_name[0]}
          </Avatar>
        )}
      </Box>

      {/* Info */}
      {loading ? (
        Array.from({ length: 10 }).map((_, i) => (
          <Skeleton key={i} variant="text" width="100%" height={30} sx={{ mb: 2 }} />
        ))
      ) : (
        <>
          {renderRow("GSC ID", user!.gsc_id)}
          {renderRow("Name", `${user!.first_name} ${user!.last_name}`)}
          {renderRow("Username", user!.username)}
          {renderRow("Email", user!.email)}
          {renderRow("Phone", user!.phone_number)}
          {renderRow("Role", user!.role)}
          {renderRow("Status", user!.status)}
          {renderRow("2FA", user!.two_factor_enabled ? "Enabled" : "Disabled")}
          {renderRow("Locked", user!.is_locked ? "Yes" : "No")}
          {renderRow("Created", new Date(user!.created_at).toLocaleString())}
          {renderRow("Updated", new Date(user!.updated_at).toLocaleString())}
        </>
      )}
    </Paper>
  );
};

export default UserProfile;