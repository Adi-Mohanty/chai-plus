import {
  Box,
  Button,
  Divider,
  Drawer,
  FormControl,
  FormControlLabel,
  FormLabel,
  IconButton,
  List,
  ListItem,
  Radio,
  RadioGroup,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import RemoveCircleIcon from "@mui/icons-material/RemoveCircle";
import { useAddOrderMutation } from "../redux/api/firebaseOrdersApi";
import { getCurrentUserAsync } from "../utils/auth";
import {
  useGetUserByIdQuery,
  useUpdateUserByIdMutation,
} from "../redux/api/firebaseUserApi";
import AddIcon from "@mui/icons-material/Add";
import AddressModal from "./AddressModal";
import LoadingPage from "./LoadingPage";
import OrderConfirmationModal from "./OrderConfirmationModal";

function Cart({
  isCartOpen,
  setIsCartOpen,
  cartItems,
  setCartItems,
  selectedAddress,
  setSelectedAddress,
  newAddress,
  setNewAddress,
  isConfirmationModalOpen,
  setIsConfirmationModalOpen,
}) {
  const [
    createOrder,
    { isLoading: isPlacingOrder, isSuccess: isOrderSuccess },
  ] = useAddOrderMutation();
  // const [selectedAddress, setSelectedAddress] = useState("");
  // const [newAddress, setNewAddress] = useState("");
  const [uid, setUid] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [addressModalOpen, setAddressModalOpen] = useState(false);

  async function fetchUid() {
    const user = await getCurrentUserAsync();
    if (user) setUid(user.uid);
    else setShowLoginModal(true);
  }

  useEffect(() => {
    fetchUid();
  }, []);

  const {
    data: userData,
    isLoading,
    isError,
  } = useGetUserByIdQuery(uid, {
    skip: !uid,
  });

  const [updateUser] = useUpdateUserByIdMutation();

  const handleCheckout = async () => {
    if (!cartItems || cartItems.length === 0) {
      alert("Your cart is empty. Please add items before checking out.");
      return;
    }

    const currentUser = await getCurrentUserAsync();

    console.log("currentUser:", currentUser);

    if (!currentUser) {
      alert("User not logged in");
      return;
    }

    const finalAddress = selectedAddress
      ? JSON.parse(selectedAddress)
      : newAddress;

    if (!finalAddress) {
      alert("Please select or add an address before checkout.");
      return;
    }

    const totalAmount = cartItems.reduce(
      (total, item) => total + item.pricePerUnit * item.quantity,
      0
    );

    const orderPayload = {
      userId: currentUser?.uid,
      orderDetails: cartItems,
      address: finalAddress,
      totalAmount,
      status: "placed",
    };

    try {
      const res = await createOrder(orderPayload).unwrap();
      console.log("Order placed successfully:", res);

      setIsConfirmationModalOpen(true);
      setIsCartOpen(false);
    } catch (error) {
      console.error("Order failed:", error);
      alert("Failed to place order. Please try again.");
    }
  };

  const openAddModal = () => {
    setAddressModalOpen(true);
  };

  const handleSaveAddress = async (newAddress) => {
    let updatedAddresses = [...(userData.addresses || []), newAddress];

    try {
      await updateUser({
        uid: userData.id,
        updates: { addresses: updatedAddresses },
      }).unwrap();

      setAddressModalOpen(false);
    } catch (err) {
      console.error("Failed to update address:", err.message);
    }
  };

  if (isPlacingOrder) return <LoadingPage />;

  return (
    <Drawer
      anchor="right"
      open={isCartOpen}
      onClose={() => setIsCartOpen(false)}
    >
      <Box
        sx={{
          width: 450,
          p: 2,
        }}
      >
        <Typography
          variant="h6"
          gutterBottom
          textAlign="center"
          sx={{ color: "#61300D", fontWeight: 550 }}
        >
          Your Cart
        </Typography>

        <Divider sx={{ mb: 2 }} />

        <List>
          {cartItems?.map((item, i) => (
            <ListItem key={i} divider sx={{ alignItems: "center" }}>
              <Box sx={{ flexGrow: 1 }}>
                <Typography fontWeight={600}>
                  {item.name} ({item.size})
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography variant="body1" color="text.secondary">
                    ₹{item.pricePerUnit} × {item.quantity} = ₹
                    {item.pricePerUnit * item.quantity}
                  </Typography>

                  <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
                    <IconButton
                      size="small"
                      variant="outlined"
                      onClick={() => {
                        const updated = [...cartItems];
                        updated[i].quantity--;
                        if (updated[i].quantity <= 0) {
                          updated.splice(i, 1);
                        }
                        setCartItems(updated);
                        localStorage.setItem(
                          "chaiCart",
                          JSON.stringify(updated)
                        );
                        if (updated.length === 0) setIsCartOpen(false);
                      }}
                    >
                      <RemoveCircleIcon />
                    </IconButton>
                    <Typography
                      sx={{ px: 0.5, display: "flex", alignItems: "center" }}
                    >
                      {item.quantity}
                    </Typography>
                    <IconButton
                      size="small"
                      variant="outlined"
                      onClick={() => {
                        const updated = [...cartItems];
                        updated[i].quantity++;
                        setCartItems(updated);
                        localStorage.setItem(
                          "chaiCart",
                          JSON.stringify(updated)
                        );
                      }}
                    >
                      <AddCircleIcon />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => {
                        const updated = cartItems.filter(
                          (_, index) => index !== i
                        );
                        setCartItems(updated);
                        localStorage.setItem(
                          "chaiCart",
                          JSON.stringify(updated)
                        );
                        if (updated.length === 0) setIsCartOpen(false);
                      }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </Box>
              </Box>
            </ListItem>
          ))}
        </List>

        <Divider sx={{ my: 2 }} />

        <FormControl component="fieldset" sx={{ mb: 2, width: "100%" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <FormLabel
              component="legend"
              sx={{ mb: 1, color: "#61300D", fontWeight: 550 }}
            >
              Select Delivery Address
            </FormLabel>

            <Button
              size="small"
              variant="outlined"
              startIcon={<AddIcon />}
              onClick={openAddModal}
            >
              Add New Address
            </Button>
          </Box>

          <RadioGroup
            value={selectedAddress}
            onChange={(e) => {
              setSelectedAddress(e.target.value);
              setNewAddress("");
            }}
          >
            {userData?.addresses?.map((address, index) => (
              <FormControlLabel
                sx={{
                  // display: "flex",
                  // justifyContent: "space-between",
                  // alignItems: "center",

                  mb: 1.5,
                }}
                key={index}
                value={JSON.stringify(address)}
                control={<Radio />}
                label={
                  <Box sx={{ whiteSpace: "pre-line", fontSize: "0.9rem" }}>
                    <strong>{address.name}</strong> | {address.phoneNo} <br />
                    {address.houseNo} | {address.apartmentName} |{" "}
                    {address.areaOrStreetName}
                    <br />
                    {address.city} | {address.state} | {address.country} |{" "}
                    {address.pinCode}
                  </Box>
                }
              />
            ))}
          </RadioGroup>
        </FormControl>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            variant="subtitle1"
            sx={{
              mb: 2,
              display: "flex",
              justifyContent: "space-between",
              fontWeight: 550,
            }}
          >
            Total:
          </Typography>

          <Typography
            variant="subtitle1"
            sx={{
              mb: 2,
              display: "flex",
              justifyContent: "space-between",
              fontWeight: 550,
            }}
          >
            ₹
            {cartItems.reduce(
              (total, item) => total + item.pricePerUnit * item.quantity,
              0
            )}
          </Typography>
        </Box>

        <Button
          variant="contained"
          fullWidth
          onClick={handleCheckout}
          sx={{
            backgroundColor: "#6b4226",
            "&:hover": { backgroundColor: "#5a3520" },
          }}
        >
          Checkout
        </Button>
      </Box>

      <AddressModal
        open={addressModalOpen}
        handleClose={() => setAddressModalOpen(false)}
        onSave={handleSaveAddress}
        initialData={null}
      />
    </Drawer>
  );
}

export default Cart;
