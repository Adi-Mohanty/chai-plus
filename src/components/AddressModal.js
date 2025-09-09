import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
} from "@mui/material";

const defaultAddress = {
  name: "",
  phoneNo: "",
  houseNo: "",
  apartmentName: "",
  areaOrStreetName: "",
  city: "",
  state: "",
  country: "",
  pinCode: "",
};

const AddressModal = ({ open, handleClose, onSave, initialData = null }) => {
  const [address, setAddress] = useState(defaultAddress);

  useEffect(() => {
    if (initialData) setAddress(initialData);
    else setAddress(defaultAddress);
  }, [initialData]);

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onSave(address);
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
      <DialogTitle textAlign="center">
        {initialData ? "Edit Address" : "Add Address"}
      </DialogTitle>
      <DialogContent>
        <Grid container spacing={2} mt={1}>
          {Object.keys(defaultAddress).map((key) => (
            <Grid item xs={6} key={key}>
              <TextField
                fullWidth
                label={key}
                name={key}
                value={address[key]}
                onChange={handleChange}
              />
            </Grid>
          ))}
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddressModal;
