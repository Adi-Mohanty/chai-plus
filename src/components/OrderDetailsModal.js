import React, { useEffect, useState } from "react";
import {
  Modal,
  Box,
  Typography,
  List,
  ListItem,
  Divider,
  Button,
  IconButton,
  Stepper,
  Step,
  StepLabel,
} from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 500,
  bgcolor: "#fff8f0",
  borderRadius: "16px",
  boxShadow: 24,
  p: 4,
  maxHeight: "80vh",
  overflowY: "auto",
};

function OrderDetailsModal({ open, onClose, order }) {
    const [activeStep, setActiveStep] = useState(0);

    const baseSteps = ["Order Placed", "Shipped", "In Transit", "Delivered"];
    const steps = order?.status === "cancelled" ? ["Order Placed", "Cancelled"] : baseSteps;

  // Map order.status to step index
 const statusIndexMap = order?.status === "cancelled"
  ? { placed: 0, cancelled: 1 }
  : { placed: 0, shipped: 1, in_transit: 2, delivered: 3 };


  useEffect(() => {
  if (open && order?.status) {
    const targetIndex = statusIndexMap[order.status.toLowerCase()] ?? 0;

    // Animate stepper from 0 to targetIndex
    let current = 0;
    const interval = setInterval(() => {
      if (current <= targetIndex) {
        setActiveStep(current);
        current++;
      } else {
        clearInterval(interval);
      }
    }, 700); // 400ms per step for smooth animation

    return () => clearInterval(interval);
  } else {
    setActiveStep(0); // Reset when modal closes
  }
}, [open, order]);


  if (!order) return null;

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={modalStyle}>
        <Box  display="flex" justifyContent="space-between" mb={2}>
            <Typography variant="h5" fontWeight={600} color="#4B2E17">
                Order Details
            </Typography>

            <IconButton
            onClick={onClose}
            sx={{
              color: "#4B2E17",
              backgroundColor: "rgba(75, 46, 23, 0.1)",
              "&:hover": {
                backgroundColor: "rgba(75, 46, 23, 0.2)",
              },
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle1" fontWeight={550} gutterBottom>
          Items in your order:
        </Typography>

        <List>
          {order?.orderDetails?.map((item, i) => (
            <ListItem
              key={i}
              disablePadding
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mb: 1,
              }}
            >
              <Box>
                <Typography fontWeight={500}>
                  {item.name} ({item.size})
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  ₹{item.pricePerUnit} × {item.quantity}
                </Typography>
              </Box>
              <Typography fontWeight={550}>
                ₹{item.pricePerUnit * item.quantity}
              </Typography>
            </ListItem>
          ))}
        </List>

        <Divider sx={{ my: 2 }} />

        <Box display="flex" justifyContent="space-between" mb={2}>
          <Typography fontWeight={600}>Total:</Typography>
          <Typography fontWeight={600}>₹{order.totalAmount}</Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Delivery Address Section */}
        <Typography variant="subtitle1" fontWeight={550} gutterBottom>
          Delivery Address:
        </Typography>

        <Box sx={{ mb: 2 }}>
          <Typography fontWeight={500}>{order.address.name}</Typography>
          <Typography variant="body2" color="text.secondary">
            {order.address.houseNo}, {order.address.apartmentName}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {order.address.areaOrStreetName}, {order.address.city} - {order.address.pinCode}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {order.address.state}, {order.address.country}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Phone: {order.address.phoneNo}
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Order Progress Section */}
        <Typography variant="subtitle1" fontWeight={550} gutterBottom>
          Order Status:
        </Typography>
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>
    </Modal>
  );
}

export default OrderDetailsModal;
