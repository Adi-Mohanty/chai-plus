import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  List,
  ListItem,
  Divider,
  Stack,
  IconButton,
  Tooltip,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import { getCurrentUserAsync, logout } from "../utils/auth";
import {
  useGetUserByIdQuery,
  useUpdateUserByIdMutation,
} from "../redux/api/firebaseUserApi";

import AddressModal from "../components/AddressModal";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import { useGetOrdersByUserIdQuery } from "../redux/api/firebaseOrdersApi";
import VisibilityIcon from "@mui/icons-material/Visibility";
import LoadingPage from "../components/LoadingPage";
import OrderDetailsModal from "../components/OrderDetailsModal";

const ProfilePage = () => {
  const [uid, setUid] = useState(null);
  // const [orders, setOrders] = useState([]);
  const [stories, setStories] = useState([]);
  const [addresses, setAddresses] = useState([]);

  useEffect(() => {
    const fetchUser = async () => {
      const user = await getCurrentUserAsync();

      console.log("userrrrrr", user);
      if (user?.uid) {
        setUid(user.uid);
      }
    };
    fetchUser();
  }, []);

  console.log("uid", uid);

  const {
    data: user,
    isLoading,
    isError,
    error,
  } = useGetUserByIdQuery(uid, {
    skip: !uid,
  });

  const {
    data: orders,
    isLoading: ordersLoading,
    isError: ordersError,
  } = useGetOrdersByUserIdQuery(uid, {
    skip: !uid,
  });

  console.log("orderssss", orders);

  const [updateUser] = useUpdateUserByIdMutation();

  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [addressToEdit, setAddressToEdit] = useState(null);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const openAddModal = () => {
    setAddressToEdit(null);
    setAddressModalOpen(true);
  };

  const openEditModal = (address) => {
    setAddressToEdit(address);
    setAddressModalOpen(true);
  };

  const openOrderModal = (order) => {
    setSelectedOrder(order);
    setOrderModalOpen(true);
  };

  const closeOrderModal = () => {
    setOrderModalOpen(false);
    setSelectedOrder(null);
  };

  const handleSaveAddress = async (newAddress) => {
    let updatedAddresses;

    if (addressToEdit) {
      updatedAddresses = user.addresses.map((addr) =>
        addr === addressToEdit ? newAddress : addr
      );
    } else {
      updatedAddresses = [...(user.addresses || []), newAddress];
    }

    try {
      await updateUser({
        uid: user.id,
        updates: { addresses: updatedAddresses },
      }).unwrap();

      setAddressModalOpen(false);
    } catch (err) {
      console.error("Failed to update address:", err.message);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      window.location.href = "/login";
    } catch (error) {
      console.error("Logout failed:", error.message);
    }
  };

  if (isLoading || !uid) return <LoadingPage />;
  if (isError) return <div>Error: {error.message}</div>;

  // console.log("userrrrrr", user);
  console.log(
    "createdAt : ",
    orders?.map((order) =>
      new Date(order.createdAt * 1000).toLocaleDateString()
    )
  );

  return (
    <Box sx={{ p: 3, height: "calc(100vh-379.03px)" }}>
      <Stack
        direction="row"
        gap={3}
        flexWrap="wrap"
        justifyContent="flex-start"
        alignItems="flex-start"
      >
        {/* User Info Section */}
        <Paper elevation={4} sx={{ width: "600px", flex: "1 1 auto", p: 2 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <Typography
              variant="h6"
              gutterBottom
              color="#61300D"
              fontWeight="550"
              m="0"
            >
              User Details
            </Typography>

            <Button
              variant="contained"
              color="secondary"
              onClick={handleLogout}
              size="small"
            >
              Logout
            </Button>
          </Box>

          <Typography variant="body1">
            <strong>Name:</strong> {user.fullName}
          </Typography>
          <Typography variant="body1">
            <strong>Email:</strong> {user.email}
          </Typography>

          <Divider sx={{ my: 1, color: "#61300D", borderBottomWidth: "2px" }} />

          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography
              variant="h6"
              gutterBottom
              color="#61300D"
              fontWeight="550"
            >
              Shipping Addresses
            </Typography>
            <Button
              size="small"
              variant="outlined"
              startIcon={<AddIcon />}
              onClick={openAddModal}
            >
              Add Address
            </Button>
          </Box>

          {user?.addresses?.length > 0 ? (
            <Box
              sx={{
                maxHeight: 214,
                overflowY: "auto",
                paddingRight: 1,
                scrollbarWidth: "none",
                "&::-webkit-scrollbar": {
                  display: "none",
                },
                msOverflowStyle: "none",
              }}
            >
              <List sx={{ paddingLeft: 0 }}>
                {user?.addresses?.map((address, index) => (
                  <React.Fragment key={index}>
                    <ListItem
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: 2,
                      }}
                    >
                      <Typography variant="body1" sx={{ flex: 1 }}>
                        {address.name} | {address.phoneNo} |
                        <br />
                        {address.houseNo} | {address.apartmentName} |{" "}
                        {address.areaOrStreetName} | <br />
                        {address.city} | {address.state} | {address.country} |{" "}
                        {address.pinCode}
                      </Typography>

                      <Tooltip title="Edit Address" arrow>
                        <IconButton
                          size="small"
                          color="primary"
                          onClick={() => openEditModal(address)}
                          sx={{
                            backgroundColor: "rgba(78, 52, 46, 0.1)",
                            borderRadius: "50%",
                            padding: "6px",
                            "&:hover": {
                              backgroundColor: "rgba(78, 52, 46, 0.3)",
                            },
                          }}
                        >
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                    </ListItem>

                    {index < user.addresses.length - 1 && (
                      <Divider sx={{ my: 1, color: "#61300D" }} />
                    )}
                  </React.Fragment>
                ))}
              </List>
            </Box>
          ) : (
            <Typography variant="body2">No addresses available.</Typography>
          )}
        </Paper>

        {/* Order History Section */}
        <Paper elevation={4} sx={{ width: "600px", flex: "1 1 auto", p: 2 }}>
          <Typography
            variant="h6"
            gutterBottom
            color="#61300D"
            fontWeight="550"
          >
            Your Orders
          </Typography>

          {ordersLoading ? (
            <Typography variant="body2">Loading orders...</Typography>
          ) : ordersError ? (
            <Typography variant="body2" color="error">
              Failed to load orders.
            </Typography>
          ) : orders.length > 0 ? (
            <Box sx={{ maxHeight: 312, overflowY: "auto" }}>
              <Table size="small" stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell>Sl No.</TableCell>
                    <TableCell>Order ID</TableCell>
                    <TableCell>Ordered On</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="center">Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {orders.map((order, index) => (
                    <TableRow key={order.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell>{order.id}</TableCell>
                      <TableCell>
                        {order.createdAt
                          ? new Date(
                              order.createdAt.seconds * 1000
                            ).toLocaleDateString()
                          : "N/A"}
                      </TableCell>
                      <TableCell>{order.status || "Pending"}</TableCell>
                      <TableCell align="center">
                        <Tooltip title="View Order Details">
                          <IconButton
                            size="small"
                            onClick={() => openOrderModal(order)}
                          >
                            <VisibilityIcon />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          ) : (
            <Typography variant="body2">No orders yet.</Typography>
          )}
        </Paper>

        {/* Your Stories */}
        <Paper elevation={4} sx={{ width: "600px", flex: "1 1 auto", p: 2 }}>
          <Typography
            variant="h6"
            gutterBottom
            color="#61300D"
            fontWeight="550"
          >
            Your Stories
          </Typography>

          <Box sx={{ height: 60, maxHeight: 312, overflowY: "auto" }}>
            {stories.length > 0 ? (
              <List>
                {stories.map((story, index) => (
                  <ListItem key={index}>
                    <Typography variant="body2">{story.title}</Typography>
                  </ListItem>
                ))}
              </List>
            ) : (
              <Typography variant="body2">No stories posted yet.</Typography>
            )}
          </Box>
        </Paper>

        {/* Your Interactions */}
        <Paper elevation={4} sx={{ width: "600px", flex: "1 1 auto", p: 2 }}>
          <Typography
            variant="h6"
            gutterBottom
            color="#61300D"
            fontWeight="550"
          >
            Your Interactions
          </Typography>

          <Box sx={{ height: 60, maxHeight: 312, overflowY: "auto" }}>
            <Typography variant="body2">No interactions yet.</Typography>
          </Box>
        </Paper>
      </Stack>

      <AddressModal
        open={addressModalOpen}
        handleClose={() => setAddressModalOpen(false)}
        onSave={handleSaveAddress}
        initialData={addressToEdit}
      />

      <OrderDetailsModal
        open={orderModalOpen}
        onClose={closeOrderModal}
        order={selectedOrder}
      />
    </Box>
  );
};

export default ProfilePage;
