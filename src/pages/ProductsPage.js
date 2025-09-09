import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  ToggleButtonGroup,
  ToggleButton,
  Drawer,
  List,
  ListItem,
  Divider,
  IconButton,
  Badge,
} from "@mui/material";
import { motion } from "framer-motion";
import classicChaiImg from "../assets/img/classic-chai-masala-square.jpeg";
import immunityChaiImg from "../assets/img/immunity-boost-chai-masala-square.jpeg";
import coolingChaiImg from "../assets/img/cooling-summer-chai-masala-square.jpeg";
import classicChaiVid from "../assets/videos/classic-masala-chai-video.mp4";
import immunityChaiVid from "../assets/videos/immunity-boost-chai-masala-vid.mp4";
import coolingChaiVid from "../assets/videos/cooling-summer-chai-masala-vid.mp4";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Cart from "../components/Cart";
import OrderConfirmationModal from "../components/OrderConfirmationModal";

const products = [
  {
    name: "Classic Chai Masala",
    description:
      "A balanced blend of traditional spices that brings authentic warmth to every cup.",
    image: classicChaiImg,
    video: classicChaiVid,
    priceChart: [
      { size: "50gm", price: 30 },
      { size: "100gm", price: 55 },
      { size: "200gm", price: 108 },
    ],
  },
  {
    name: "Immunity Boost Chai Masala",
    description:
      "Perfect for cold and flu season. Contains tulsi, ginger, clove, and black pepper to strengthen immunity and warm your body.",
    image: immunityChaiImg,
    video: immunityChaiVid,
    priceChart: [
      { size: "50gm", price: 30 },
      { size: "100gm", price: 55 },
      { size: "200gm", price: 108 },
    ],
  },
  {
    name: "Cooling Summer Chai Masala",
    description:
      "Light and fragrant with fennel seeds, rose petals, and green cardamom. Great for iced or chilled chai.",
    image: coolingChaiImg,
    video: coolingChaiVid,
    priceChart: [
      { size: "50gm", price: 30 },
      { size: "100gm", price: 55 },
      { size: "200gm", price: 108 },
    ],
  },
];

export default function ProductsPage() {
  const [selections, setSelections] = useState(
    products.map(() => ({
      size: "100gm",
      quantity: 1,
    }))
  );

  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [selectedAddress, setSelectedAddress] = useState("");
  const [newAddress, setNewAddress] = useState("");
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);

  const handleChange = (index, field, value) => {
    const newSelections = [...selections];
    newSelections[index][field] = field === "quantity" ? Number(value) : value;
    setSelections(newSelections);
  };

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("chaiCart"));
    console.log("storedCart: ", storedCart);

    if (storedCart) {
      setCartItems(storedCart);
    }
  }, []);

  const handleAddToCart = (product, size, quantity, selectedPrice) => {
    const existingIndex = cartItems.findIndex(
      (item) => item.name === product.name && item.size === size
    );

    let updatedCart;

    if (existingIndex !== -1) {
      updatedCart = [...cartItems];
      updatedCart[existingIndex].quantity += quantity;
    } else {
      updatedCart = [
        ...cartItems,
        {
          name: product.name,
          size,
          quantity,
          pricePerUnit: selectedPrice,
        },
      ];
    }

    setCartItems(updatedCart);
    localStorage.setItem("chaiCart", JSON.stringify(updatedCart));
  };

  const handleOrderConfirmationClose = () => {
    setIsConfirmationModalOpen(false);

    setTimeout(() => {
      setCartItems([]);
      localStorage.removeItem("chaiCart");
      setSelectedAddress("");
      setNewAddress("");
      // setIsCartOpen(false);
    }, 300);
  };

  return (
    <Box
      sx={{
        backgroundColor: "#fff8f0",
        py: 8,
        minHeight: "100vh",
      }}
    >
      <Box
        sx={{
          position: "fixed",
          top: 85,
          right: 40,
          zIndex: 1000,
        }}
      >
        <IconButton onClick={() => setIsCartOpen(true)}>
          <Badge
            badgeContent={cartItems.reduce((a, c) => a + c.quantity, 0)}
            color="secondary"
          >
            <ShoppingCartIcon fontSize="large" />
          </Badge>
        </IconButton>
      </Box>

      <Container>
        {products.map((product, index) => {
          const { size, quantity } = selections[index];
          const selectedPrice =
            product.priceChart.find((p) => p.size === size)?.price || 0;
          const totalPrice = selectedPrice * quantity;

          return (
            <Card
              key={index}
              component={motion.div}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                backgroundColor: "#fdf4e3",
                borderRadius: 4,
                boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
                overflow: "hidden",
                mb: 6,
              }}
            >
              <Box
                sx={{
                  flex: 1,
                  backgroundColor: "#ffe0b2",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  p: 4,
                }}
              >
                <Box
                  sx={{
                    width: "320px",
                    aspectRatio: "1",
                    position: "relative",
                    borderRadius: "15px",
                    overflow: "hidden",
                    "&:hover img": { opacity: 0 },
                    "&:hover video": { opacity: 1 },
                  }}
                >
                  <Box
                    component="img"
                    src={product.image}
                    alt={product.name}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      borderRadius: "15px",
                      transition: "opacity 0.5s ease",
                      position: "absolute",
                      top: 0,
                      left: 0,
                      zIndex: 1,
                    }}
                  />
                  <Box
                    component="video"
                    src={product.video}
                    muted
                    autoPlay
                    loop
                    playsInline
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      borderRadius: "15px",
                      opacity: 0,
                      transition: "opacity 0.5s ease",
                      position: "absolute",
                      top: 0,
                      left: 0,
                      zIndex: 0,
                    }}
                  />
                </Box>
              </Box>

              <CardContent sx={{ flex: 2, p: 4 }}>
                <Typography
                  variant="h4"
                  fontWeight={700}
                  gutterBottom
                  color="primary.dark"
                >
                  {product.name}
                </Typography>

                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ mb: 4 }}
                >
                  {product.description}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <ToggleButtonGroup
                    exclusive
                    value={size}
                    onChange={(_, newSize) => {
                      if (newSize) handleChange(index, "size", newSize);
                    }}
                    sx={{ mb: 3 }}
                  >
                    {product.priceChart.map(({ size: sz }) => (
                      <ToggleButton
                        key={sz}
                        value={sz}
                        sx={{
                          px: 3,
                          fontWeight: 600,
                          color: size === sz ? "#fff" : "#6b4226",
                          bgcolor: size === sz ? "#6b4226" : "#fff",
                          "&:hover": {
                            bgcolor: size === sz ? "#5a3520" : "#f0e0c8",
                          },
                        }}
                      >
                        {sz}
                      </ToggleButton>
                    ))}
                  </ToggleButtonGroup>

                  <TextField
                    label="Quantity"
                    type="number"
                    value={quantity}
                    onChange={(e) =>
                      handleChange(index, "quantity", e.target.value)
                    }
                    inputProps={{ min: 1 }}
                    sx={{ mb: 3 }}
                  />
                </Box>

                <Typography variant="h6" sx={{ color: "#a0522d", mb: 3 }}>
                  Total Price: ₹{totalPrice}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    alignContent: "center",
                  }}
                >
                  <Button
                    variant="contained"
                    size="large"
                    sx={{
                      backgroundColor: "#6b4226",
                      "&:hover": { backgroundColor: "#5a3520" },
                    }}
                    onClick={() =>
                      handleAddToCart(product, size, quantity, selectedPrice)
                    }
                  >
                    Add to Cart
                  </Button>
                </Box>
              </CardContent>
            </Card>
          );
        })}
      </Container>

      <Cart
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
        cartItems={cartItems}
        setCartItems={setCartItems}
        selectedAddress={selectedAddress}
        setSelectedAddress={setSelectedAddress}
        newAddress={newAddress}
        setNewAddress={setNewAddress}
        isConfirmationModalOpen={isConfirmationModalOpen}
        setIsConfirmationModalOpen={setIsConfirmationModalOpen}
      />

      {isConfirmationModalOpen && (
        <OrderConfirmationModal
          open={true}
          onClose={handleOrderConfirmationClose}
          orderedItems={cartItems}
          total={cartItems.reduce(
            (total, item) => total + item.pricePerUnit * item.quantity,
            0
          )}
        />
      )}
    </Box>
  );
}
