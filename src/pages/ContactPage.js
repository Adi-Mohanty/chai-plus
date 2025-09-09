import React, { useState } from "react";
import emailjs from "emailjs-com";
import {
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { motion } from "framer-motion";
import EmailIcon from "@mui/icons-material/Email";
import PersonIcon from "@mui/icons-material/Person";
import MessageIcon from "@mui/icons-material/Message";
import RoomIcon from "@mui/icons-material/Room";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";

const inquiryTypes = [
  "Feedback",
  "Collaboration",
  "Wholesale Inquiry",
  "Retail Partnership",
  "Media & Press",
  "Event Catering",
  "Bulk Purchase",
  "Custom Blend Request",
  "Shipping & Delivery",
  "Other",
];

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    inquiryType: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "your_service_id", // from EmailJS
        "your_template_id", // from EmailJS
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          inquiry_type: formData.inquiryType,
        },
        "your_user_id" // public key from EmailJS
      )
      .then(
        (result) => {
          alert("Message sent successfully!");
          setFormData({
            name: "",
            email: "",
            message: "",
            inquiryType: "",
          });
        },
        (error) => {
          alert("Failed to send message. Try again later.");
        }
      );
  };

  return (
    <Box
      sx={{
        backgroundColor: "#FFFFFF",
        minHeight: "100vh",
        padding: 4,
        fontFamily: "Georgia, serif",
      }}
    >
      <Box
        component={motion.div}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        sx={{ textAlign: "center", marginBottom: 6 }}
      >
        <Typography variant="h3" sx={{ color: "#8B4513", fontWeight: "bold" }}>
          Let’s Stir Something Up Together.
        </Typography>
        <Typography variant="h6" sx={{ color: "#5D4037", marginTop: 2 }}>
          Have a question, feedback, or just want to say hello? We’d love to
          hear from you.
        </Typography>
      </Box>

      <Box
        component={motion.form}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        sx={{
          backgroundColor: "#fff8e1",
          borderRadius: 4,
          padding: 4,
          maxWidth: 600,
          margin: "0 auto",
          boxShadow: 3,
        }}
      >
        <TextField
          fullWidth
          label="Name"
          margin="normal"
          name="name"
          value={formData.name}
          onChange={handleChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PersonIcon color="warning" />
              </InputAdornment>
            ),
          }}
        />
        <TextField
          fullWidth
          label="Email"
          margin="normal"
          name="email"
          value={formData.email}
          onChange={handleChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <EmailIcon color="warning" />
              </InputAdornment>
            ),
          }}
        />
        <TextField
          fullWidth
          label="Message"
          margin="normal"
          name="message"
          multiline
          rows={2}
          value={formData.message}
          onChange={handleChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <MessageIcon color="warning" />
              </InputAdornment>
            ),
          }}
        />
        <TextField
          select
          fullWidth
          label="Inquiry Type"
          margin="normal"
          defaultValue=""
          name="inquiryType"
          value={formData.inquiryType}
          onChange={handleChange}
        >
          {inquiryTypes.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
        <Button
          variant="contained"
          color="warning"
          fullWidth
          sx={{
            marginTop: 2,
            fontWeight: "bold",
            textTransform: "none",
            fontSize: 18,
          }}
          onClick={handleSubmit}
        >
          Send the Flavor
        </Button>
      </Box>

      <Box
        sx={{
          textAlign: "center",
          marginTop: 6,
          fontStyle: "italic",
          fontSize: 25,
          color: "#795548",
        }}
      >
        “Spice is the variety of life, and we’re all about it.”
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1.5fr" },
          gap: 4,
          alignItems: "start",
          marginTop: 10,
          padding: 2,
        }}
      >
        <Box sx={{ textAlign: "center" }}>
          <Typography variant="h5" color="#8B0000" gutterBottom>
            Visit Our Spice Studio
          </Typography>
          <Typography variant="body1" sx={{ color: "#6D4C41", mb: 2 }}>
            123 Masala Lane, Flavor Town, Spice State, 456789
            <br />
            Open: Mon - Sat | 9 AM - 6 PM
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: "#8B0000",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 2,
            }}
          >
            Follow Us:
            <IconButton
              href="https://www.instagram.com/chai.lyf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon sx={{ fontSize: 30, color: "#E1306C" }} />
            </IconButton>
            <FacebookIcon sx={{ fontSize: 30, color: "#3b5998" }} />
          </Typography>
        </Box>

        <Box
          component="iframe"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4705.2887918262095!2d85.80518293999592!3d20.347784874334838!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1908e025984c55%3A0xee1fcd1f11e55141!2sDLF%20Cyber%20City!5e1!3m2!1sen!2sin!4v1745299556839!5m2!1sen!2sin"
          allowFullScreen
          loading="lazy"
          sx={{
            width: "100%",
            height: 300,
            border: 0,
            borderRadius: 2,
            boxShadow: 2,
          }}
        />
      </Box>
    </Box>
  );
};

export default ContactPage;
