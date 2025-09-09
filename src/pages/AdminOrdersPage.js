import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  TextField,
  TablePagination,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { useGetAllOrdersQuery, useUpdateOrderByIdMutation } from "../redux/api/firebaseOrdersApi";

const AdminOrdersPage = () => {
  const { data: ordersData = [], isLoading } = useGetAllOrdersQuery();
  const [updateOrderStatus] = useUpdateOrderByIdMutation();

  const [statusFilter, setStatusFilter] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [filteredOrders, setFilteredOrders] = useState([]);

  const [statusUpdates, setStatusUpdates] = useState({});

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleApplyFilters = () => {
    if (!ordersData) return;

    console.log("ordersData: ", ordersData);

    const filtered = ordersData.filter((order) => {
      const matchesStatus = statusFilter ? order.status === statusFilter : true;
      const orderDate = order.createdAt?.toDate ? order.createdAt.toDate() : new Date(order.createdAt);
      const matchesDate =
        (!startDate || orderDate >= startDate) && (!endDate || orderDate <= endDate);
      return matchesStatus && matchesDate;
    });

    setFilteredOrders(filtered);
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateOrderStatus({ orderId: id, updates: { status: newStatus } });
    } catch (err) {
      console.error("Failed to update order:", err);
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    const newValue = parseInt(event.target.value, 10);
    setRowsPerPage(newValue);
    setPage(0);
  };


  const displayedOrders = filteredOrders.length > 0 ? filteredOrders : ordersData;
  const paginatedOrders =
  rowsPerPage === -1
    ? displayedOrders
    : displayedOrders.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Box sx={{ p: 4, backgroundColor: "#FFFFFF", minHeight: "100vh" }}>
      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
          textAlign: "center",
          color: "#5A3E36",
        }}
      >
        Manage Orders
      </Typography>

      {/* Filter Section */}
      <Paper sx={{ p: 3, mb: 4, borderRadius: "16px", boxShadow: 3, bgcolor: "#fff3e0" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Box sx={{display: "flex", flexWrap: "wrap", gap: 3}}>
            <FormControl sx={{ minWidth: 180, bgcolor: "#FFFFFF" }} size="small">
              <InputLabel>Status</InputLabel>
              <Select
                label="Status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="placed">Placed</MenuItem>
                <MenuItem value="shipped">Shipped</MenuItem>
                <MenuItem value="in_transit">In Transit</MenuItem>
                <MenuItem value="delivered">Delivered</MenuItem>
                <MenuItem value="cancelled">Cancelled</MenuItem>
              </Select>
            </FormControl>

            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label="Start Date"
                value={startDate}
                onChange={(newValue) => setStartDate(newValue)}
                slotProps={{
                  textField: {
                    size: "small",
                    sx: { width: 180, bgcolor: "#FFFFFF" },
                  },
                }}
              />
            </LocalizationProvider>

            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label="End Date"
                value={endDate}
                onChange={(newValue) => setEndDate(newValue)}
                slotProps={{
                  textField: {
                    size: "small",
                    sx: { width: 180, bgcolor: "#FFFFFF" },
                  },
                }}
              />
            </LocalizationProvider>
          </Box>

          <Button
            variant="contained"
            sx={{
              backgroundColor: "#5A3E36",
              color: "white",
              textTransform: "none",
              borderRadius: "8px",
              "&:hover": { backgroundColor: "#4B2E2A" },
            }}
            onClick={handleApplyFilters}
          >
            Apply Filters
          </Button>
        </Box>
      </Paper>

      {/* Orders Table */}
      <TableContainer component={Paper} sx={{ borderRadius: "16px", boxShadow: 4 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#fff3e0" }}>
              <TableCell sx={{ fontWeight: "bold", color: "#5A3E36" }}>Sl No.</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#5A3E36" }}>Order ID</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#5A3E36" }}>Customer</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#5A3E36" }}>Date</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#5A3E36" }}>Amount</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#5A3E36" }}>Status</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "#5A3E36" }}>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} sx={{ textAlign: "center", py: 3 }}>
                  Loading orders...
                </TableCell>
              </TableRow>
            ) : paginatedOrders.length > 0 ? (
              paginatedOrders.map((order, index) => (
                <TableRow key={order.id}>
                  <TableCell>{page * rowsPerPage + index + 1}</TableCell>
                  <TableCell>{order.id}</TableCell>
                  <TableCell>{order.address?.name || "Unknown"}</TableCell>
                  <TableCell>
                    {order.createdAt?.toDate
                      ? order.createdAt.toDate().toLocaleDateString()
                      : "N/A"}
                  </TableCell>
                  <TableCell>₹{order.totalAmount || 0}</TableCell>
                  <TableCell>
                    <FormControl size="small" fullWidth variant="outlined" sx={{ minWidth: 150 }}>
                      <InputLabel id={`status-label-${order.id}`}>Status</InputLabel>
                      <Select
                        label="Status"
                        labelId={`status-label-${order.id}`}
                        value={statusUpdates[order.id] || order.status || "placed"}
                        onChange={(e) =>
                            setStatusUpdates((prev) => ({
                            ...prev,
                            [order.id]: e.target.value,
                            }))
                        }
                      >
                        <MenuItem value="placed">Placed</MenuItem>
                        <MenuItem value="shipped">Shipped</MenuItem>
                        <MenuItem value="in_transit">In Transit</MenuItem>
                        <MenuItem value="delivered">Delivered</MenuItem>
                        <MenuItem value="cancelled">Cancelled</MenuItem>
                      </Select>
                    </FormControl>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="outlined"
                      color="primary"
                      sx={{ textTransform: "none" }}
                      onClick={() =>
                        handleStatusChange(order.id, statusUpdates[order.id] || order.status)
                      }
                    >
                      Update
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} sx={{ textAlign: "center", py: 3 }}>
                  No orders found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        <TablePagination
          component="div"
          count={displayedOrders.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[10, 20, 30, { label: "All", value: -1 }]}
        />
      </TableContainer>
    </Box>
  );
};

export default AdminOrdersPage;
