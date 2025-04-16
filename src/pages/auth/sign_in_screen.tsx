import React, { useState } from "react";
import { Box, TextField, Typography, Button, CircularProgress } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";


const baseURL = process.env.REACT_APP_AUTOSAVE_API_BASE_URL;

const LoginScreen: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await axiosInstance.post(`${baseURL}/api/auth/login`, {
        email,
        password,
      });

      console.log("Login successful:", response.data);

      navigate(`/confirm-otp?email=${email}&register=0`);
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 400, mx: "auto", mt: 10, p: 3, bgcolor: "white", borderRadius: 2, boxShadow: 3 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Sign In
      </Typography>

      <TextField
        fullWidth
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        margin="normal"
      />

      <TextField
        fullWidth
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        margin="normal"
      />

      {error && (
        <Typography color="error" sx={{ mt: 1, textAlign: "center" }}>
          {error}
        </Typography>
      )}

      <Box sx={{ mt: 3 }}>
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <CircularProgress color="warning" />
          </Box>
        ) : (
          <Button fullWidth variant="contained" color="warning" onClick={handleLogin}>
            Sign In
          </Button>
        )}
      </Box>

      <Box sx={{ mt: 2, textAlign: "center" }}>
        <Typography variant="body2">
          Don’t have an account?{" "}
          <span
            style={{ color: "#DAA520", cursor: "pointer" }}
            onClick={() => navigate("/sign-up")}
          >
            Sign Up
          </span>
        </Typography>
      </Box>
    </Box>
  );
};

export default LoginScreen;
