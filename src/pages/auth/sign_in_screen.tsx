import React, { useState } from "react";
import { Box, TextField, Typography, Button, CircularProgress } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";

const baseURL = process.env.REACT_APP_AUTOSAVE_API_BASE_URL;
const inputStyle = {
  '& label.Mui-focused': {
      color: '#B8860B',
  },
  '& .MuiOutlinedInput-root': {
      '&.Mui-focused fieldset': {
          borderColor: '#B8860B',
      },
  },
  '& input': {
      caretColor: '#B8860B',
  },
};

const LoginScreen: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e?: React.FormEvent) => {
    // Prevent default form submission behavior that might cause reload
    if (e) {
      e.preventDefault();
    }

    // Basic validation
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axiosInstance.post(`${baseURL}/api/auth/admin/login`, {
        email,
        password,
      });

      console.log("Login successful:", response.data);
      navigate(`/confirm-otp?email=${email}&register=0`);
    } catch (err: any) {
      // Make sure to catch all types of errors
      if (err.response) {
        setError(err.response.data?.error || "Login failed");
      } else if (err.request) {
        setError("Network error - please try again");
      } else {
        setError("An unexpected error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleLogin();
  };

  return (
    <Box 
      component="form"
      onSubmit={handleSubmit}
      sx={{ maxWidth: 400, mx: "auto", mt: 10, p: 3, bgcolor: "white", borderRadius: 2, boxShadow: 3 }}
    >
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Sign In
      </Typography>

      <TextField
        fullWidth
        label="Email"
        type="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setError(null);
        }}
        margin="normal"
        required
        sx={inputStyle}
      />

      <TextField
        fullWidth
        label="Password"
        type="password"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
          setError(null);
        }}
        margin="normal"
        required
        sx={inputStyle}
      />

      {error && (
        <Typography color="error" sx={{ mt: 1, textAlign: "center" }}>
          {error}
        </Typography>
      )}

      <Box sx={{ mt: 3 }}>
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <CircularProgress sx={{ color: "#B8860B" }} />
          </Box>
        ) : (
          <Button fullWidth variant="contained" sx={{ backgroundColor: "#B8860B" }} onClick={handleLogin}>
            Sign In
          </Button>
        )}
      </Box>

      {/* <Box sx={{ mt: 2, textAlign: "center" }}>
        <Typography variant="body2">
          Don't have an account?{" "}
          <span
            style={{ color: "#B8860B", cursor: "pointer" }}
            onClick={() => navigate("/sign-up")}
          >
            Sign Up
          </span>
        </Typography>
      </Box> */}
    </Box>
  );
};

export default LoginScreen;