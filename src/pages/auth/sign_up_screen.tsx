import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  CircularProgress,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";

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

const baseURL = process.env.REACT_APP_AUTOSAVE_API_BASE_URL;

const SignUpScreen: React.FC = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignUp = async () => {
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    const userData = {
      username,
      email,
      password,
      phone_number: phone,
      first_name: firstName,
      last_name: lastName,
    };

    setLoading(true);
    setError(null);

    try {
      const response = await axiosInstance.post(`${baseURL}/api/auth/register`, userData);
      console.log("Signup Success:", response.data);

      navigate(`/confirm-otp?email=${email}&register=1`);
    } catch (err: any) {
      const msg = err.response?.data?.error || "Signup failed. Try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        maxWidth: 500,
        mx: "auto",
        mt: 8,
        px: 3,
        py: 4,
        bgcolor: "white",
        borderRadius: 2,
        boxShadow: 3,
      }}
    >
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Sign Up
      </Typography>

      <TextField
        fullWidth
        label="User Name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        margin="normal"
        sx={inputStyle}
      />

      <Box sx={{ display: "flex", gap: 2 }}>
        <TextField
          fullWidth
          label="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          margin="normal"
          sx={inputStyle}
        />
        <TextField
          fullWidth
          label="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          margin="normal"
          sx={inputStyle}
        />
      </Box>

      <TextField
        fullWidth
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        margin="normal"
        sx={inputStyle}
      />

      <TextField
        fullWidth
        label="Phone Number"
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        margin="normal"
        sx={inputStyle}
      />

      <TextField
        fullWidth
        label="New Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        margin="normal"
        sx={inputStyle}
      />

      <TextField
        fullWidth
        label="Confirm Password"
        type="password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        margin="normal"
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
          <Button fullWidth variant="contained" sx={{ backgroundColor: "#B8860B" }} onClick={handleSignUp}>
            Sign Up
          </Button>
        )}
      </Box>

      <Box sx={{ mt: 2, textAlign: "center" }}>
        <Typography variant="body2">
          Already have an account?{" "}
          <span
            style={{ color: "#B8860B", cursor: "pointer" }}
            onClick={() => navigate("/sign-in")}
          >
            Sign In
          </span>
        </Typography>
      </Box>
    </Box>
  );
};

export default SignUpScreen;
