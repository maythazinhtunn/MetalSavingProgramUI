import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  CircularProgress,
  Alert,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";

const OTPVerification = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const email = queryParams.get("email") || "";
  const isRegister = queryParams.get("register") === "1";

  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [error, setError] = useState("");
  const [resendMessage, setResendMessage] = useState("");

  const baseURL = process.env.REACT_APP_AUTOSAVE_API_BASE_URL;

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < otp.length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  useEffect(() => {
    const allFilled = otp.every((val) => val !== "");
    if (allFilled) {
      handleVerify();
    }
  }, [otp]);

  const handleVerify = async () => {
    try {
      setLoading(true);
      const otpString = otp.join("");
  
      const url = `${baseURL}/api/auth/${isRegister ? "register" : "login"}/verify-otp`;
      const response = await axiosInstance.post(url, {
        email,
        otp: otpString,
      });
  
      localStorage.setItem("authToken", response.data.token);
      localStorage.setItem('userRole', response.data.user.role);
      localStorage.setItem("isAuthenticated", "true"); // ✅ Add this
  
      setLoading(false);
      navigate(isRegister ? "/sign-in" : "/dashboard"); // Go to dashboard if logged in
    } catch (err: any) {
      setLoading(false);
      setError(err?.response?.data?.error || "OTP verification failed");
    }
  };

  const handleResend = async () => {
    try {
      setResendLoading(true);

      const url = `${baseURL}/api/auth/resend-otp`;
      const response = await axiosInstance.post(url, {
        email,
      });

      setResendMessage(response?.data?.message || "OTP resent successfully");
      setResendLoading(false);
    } catch (err: any) {
      setResendLoading(false);
      setError(err?.response?.data?.message || "Failed to resend OTP");
    }
  };

  return (
    <Box display="flex" flexDirection="column" alignItems="center" p={4}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        OTP Code Verification
      </Typography>
      <Typography variant="body1" textAlign="center" mb={3}>
        Please enter the verification code sent to your email.
      </Typography>

      <Box display="flex" justifyContent="center" gap={2} mb={2}>
        {otp.map((digit, index) => (
          <TextField
            key={index}
            inputRef={(el) => (inputsRef.current[index] = el)}
            inputProps={{ maxLength: 1, style: { textAlign: "center" } }}
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !otp[index] && index > 0) {
                inputsRef.current[index - 1]?.focus();
              }
            }}
            sx={{
              width: 50,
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
            }}
          />
        ))}
      </Box>

      {loading && <CircularProgress sx={{ mb: 2 }} />}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {resendLoading && <CircularProgress size={20} />}

      <Typography variant="body2" mt={2}>
        Don’t get the code?
        <Button onClick={handleResend} size="small" sx={{ ml: 1 }}>
          Resend
        </Button>
      </Typography>

      {resendMessage && (
        <Typography variant="body2" color="#B8860B" mt={1}>
          {resendMessage}
        </Typography>
      )}
    </Box>
  );
};

export default OTPVerification;
