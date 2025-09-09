import React from "react";
import {
  Modal,
  Box,
  Typography,
  List,
  ListItem,
  Divider,
  Button,
  IconButton,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import LoadingPage from "./LoadingPage";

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

function OrderConfirmationModal({
  // isPlacingOrder,
  open,
  onClose,
  orderedItems,
  total,
}) {
  return (
    <Modal open={open} onClose={onClose}>
      {/* {isPlacingOrder && <LoadingPage />} */}
      <Box sx={modalStyle}>
        <Box textAlign="center" mb={2}>
          <CheckCircleIcon sx={{ fontSize: 60, color: "#4CAF50" }} />
          <Typography variant="h5" fontWeight={600} color="#4B2E17" mt={1}>
            Order Placed Successfully!
          </Typography>
          <Typography variant="body1" mt={1} color="text.secondary">
            Thank you for choosing <b>Chai+</b>. Your delicious chai is on its
            way!
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle1" fontWeight={550} gutterBottom>
          Order Summary
        </Typography>

        <List>
          {orderedItems.map((item, i) => (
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
          <Typography fontWeight={600}>₹{total}</Typography>
        </Box>

        <Typography
          variant="body2"
          color="text.secondary"
          mb={2}
          fontStyle="italic"
        >
          Estimated delivery in 3-5 days. You’ll receive updates by email.
        </Typography>

        <Box display="flex" gap={2} justifyContent="flex-end">
          <Button onClick={onClose} variant="outlined">
            Close
          </Button>
          {/* <Button
            variant="contained"
            onClick={() => {
              onClose();
              window.location.href = "/products";
            }}
            sx={{
              backgroundColor: "#6b4226",
              "&:hover": { backgroundColor: "#5a3520" },
            }}
          >
            Go to Orders
          </Button> */}
        </Box>
      </Box>
    </Modal>
  );
}

export default OrderConfirmationModal;
