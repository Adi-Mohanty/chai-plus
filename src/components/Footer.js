import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
  TextField,
  Button,
} from "@mui/material";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import FacebookIcon from "@mui/icons-material/Facebook";

function Footer() {
  return (
    <Box sx={{ backgroundColor: "#4E342E", color: "white", py: 6 }}>
      <Container disableGutters>
        <Grid
          container
          spacing={4}
          sx={{ width: "100%", margin: 0 }}
          justifyContent="space-between"
        >
          {/* Brand Info */}
          <Grid item xs={12} md={4}>
            <Box px={3}>
              <Typography variant="h6" gutterBottom fontWeight="bold">
                Chai Masala Co.
              </Typography>
              <Typography variant="body2">
                Celebrating the essence of Indian chai through handcrafted
                masalas.
              </Typography>
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={2}>
            <Box px={3}>
              <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                Quick Links
              </Typography>
              <Link
                href="/"
                variant="subtitle2"
                color="inherit"
                underline="hover"
                display="block"
              >
                Home
              </Link>
              <Link
                href="/about"
                variant="subtitle2"
                color="inherit"
                underline="hover"
                display="block"
              >
                About
              </Link>
              <Link
                href="/products"
                variant="subtitle2"
                color="inherit"
                underline="hover"
                display="block"
              >
                Products
              </Link>
              <Link
                href="/ingredients"
                variant="subtitle2"
                color="inherit"
                underline="hover"
                display="block"
              >
                Ingredients
              </Link>
              <Link
                href="/contact"
                variant="subtitle2"
                color="inherit"
                underline="hover"
                display="block"
              >
                Contact
              </Link>
            </Box>
          </Grid>

          {/* Contact & Social */}
          <Grid item xs={12} md={6}>
            <Box px={3}>
              <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                Stay Connected
              </Typography>
              <Box display="flex" alignItems="center" gap={2} mt={1}>
                <IconButton
                  color="inherit"
                  href="https://instagram.com"
                  target="_blank"
                >
                  <InstagramIcon />
                </IconButton>
                <IconButton
                  color="inherit"
                  href="https://youtube.com"
                  target="_blank"
                >
                  <YouTubeIcon />
                </IconButton>
                <IconButton
                  color="inherit"
                  href="https://facebook.com"
                  target="_blank"
                >
                  <FacebookIcon />
                </IconButton>
              </Box>
              <Box mt={2}>
                <Typography variant="body2">
                  Email: support@chaimasala.co
                </Typography>
              </Box>
              <Box mt={2} display="flex" gap={1}>
                <TextField
                  size="small"
                  variant="outlined"
                  placeholder="Enter your email"
                  sx={{
                    backgroundColor: "white",
                    borderRadius: 1,
                    flex: 1,
                  }}
                />
                <Button variant="contained" color="secondary">
                  Subscribe
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Box textAlign="center" mt={4}>
          <Typography variant="body2" color="gray">
            &copy; {new Date().getFullYear()} Chai Masala Co. All rights
            reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;
