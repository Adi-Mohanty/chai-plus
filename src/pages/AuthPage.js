import React, { useState } from "react";
import {
  Grid,
  Paper,
  TextField,
  Typography,
  Button,
  Snackbar,
  Alert,
  Box,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useLoginMutation, useSignupMutation } from "../redux/api/authApi";
import backgroundImage from "../assets/img/parallax-background.jpeg";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

export default function AuthPage() {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
    addresses: [],
  });
  const [error, setError] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const [login] = useLoginMutation();
  const [signup] = useSignupMutation();

  const handleCloseSnackbar = () => setOpenSnackbar(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let user;
      if (isSignup) {
        await signup({
          email: formData.email,
          password: formData.password,
          fullName: formData.fullName,
          type: "user",
          addresses: formData.addresses,
        }).unwrap();
      } else {
        await login({
          email: formData.email,
          password: formData.password,
        }).unwrap();
      }

      navigate("/");
    } catch (err) {
      setError(err?.message || "Something went wrong");
      setOpenSnackbar(true);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        p: 2,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Paper
          elevation={12}
          sx={{
            p: 4,
            maxWidth: 480,
            width: "100%",
            background: "rgba(255, 255, 255, 0.2)",
            borderRadius: "16px",
            backdropFilter: "blur(12px)",
            color: "white",
          }}
        >
          <Typography variant="h4" textAlign="center" mb={3}>
            {isSignup ? "Sign Up" : "Log In"}
          </Typography>

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            {isSignup && (
              <TextField
                fullWidth
                name="fullName"
                label="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            )}

            <TextField
              fullWidth
              name="email"
              label="Email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <TextField
              fullWidth
              name="password"
              label="Password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleChange}
              required
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword((prev) => !prev)}
                      edge="end"
                      aria-label="toggle password visibility"
                    >
                      {showPassword ? (
                        <VisibilityOffIcon />
                      ) : (
                        <VisibilityIcon />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              fullWidth
              type="submit"
              variant="contained"
              sx={{ bgcolor: "#042D62" }}
            >
              {isSignup ? "Sign Up" : "Log In"}
            </Button>

            <Typography variant="body2" textAlign="center">
              {isSignup ? "Already have an account?" : "Don't have an account?"}
              <Button
                variant="text"
                onClick={() => setIsSignup(!isSignup)}
                sx={{ color: "#FFF", ml: 1 }}
              >
                {isSignup ? "Log In" : "Sign Up"}
              </Button>
            </Typography>
          </Box>
        </Paper>
      </motion.div>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
      >
        <Alert onClose={handleCloseSnackbar} severity="error">
          {error}
        </Alert>
      </Snackbar>
    </Box>
  );
}
