import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Chip,
} from "@mui/material";
import heroChaiImg from "../assets/img/hero-chai-bg.jpeg";
import immunityChaiImg from "../assets/img/immunity-chai.jpeg";
import classicChaiImg from "../assets/img/classic-chai.jpeg";
import coolingChaiImg from "../assets/img/cooling-chai.jpeg";
import parallaxBgImg from "../assets/img/parallax-background.jpeg";
import cinnamonImg from "../assets/img/Cinnamon.jpeg";
import clovesImg from "../assets/img/Cloves.jpeg";
import blackPepperImg from "../assets/img/Black-peppercorns.jpeg";
import greenCardamomsImg from "../assets/img/Green-cardamoms.jpeg";
import blackCardamomsImg from "../assets/img/Black-cardamoms.jpeg";

import tulsiImg from "../assets/img/Tulsi-leaves.jpeg";
import freshGingerImg from "../assets/img/Fresh-ginger.jpeg";
import fennelSeedsImg from "../assets/img/fennel-seeds.jpeg";
import nutmegImg from "../assets/img/Grated-nutmeg.jpeg";
import rosePetalsImg from "../assets/img/Dried-rose-petals.jpeg";
import { motion } from "framer-motion";

const chaiTypes = [
  {
    title: "Immunity Boost Chai Masala",
    description:
      "Perfect for cold and flu season. Contains tulsi, ginger, clove, and black pepper to strengthen immunity and warm your body.",
    image: immunityChaiImg,
  },
  {
    title: "Classic Chai Masala",
    description:
      "A balanced blend of traditional spices that brings authentic warmth to every cup. Includes cinnamon, cardamom, and nutmeg.",
    image: classicChaiImg,
  },
  {
    title: "Cooling Summer Chai Masala",
    description:
      "Light and fragrant with fennel seeds, rose petals, and green cardamom. Great for iced or chilled chai.",
    image: coolingChaiImg,
  },
];

const ingredients = [
  {
    name: "Cinnamon",
    benefit: "Improves digestion & balances blood sugar.",
    taste: "Sweet and woody flavor.",
    image: cinnamonImg,
  },
  {
    name: "Clove",
    benefit: "Anti-inflammatory and antioxidant-rich.",
    taste: "Warm and pungent.",
    image: clovesImg,
  },
  {
    name: "Black Cardamom",
    benefit: "Good for respiratory health.",
    taste: "Smoky and bold.",
    image: blackCardamomsImg,
  },
  {
    name: "Green Cardamom",
    benefit: "Freshens breath and aids digestion.",
    taste: "Sweet and floral.",
    image: greenCardamomsImg,
  },
  {
    name: "Black Pepper",
    benefit: "Boosts metabolism and absorption.",
    taste: "Sharp and spicy.",
    image: blackPepperImg,
  },
  {
    name: "Fennel Seeds",
    benefit: "Cools the body and supports digestion.",
    taste: "Sweet and licorice-like.",
    image: fennelSeedsImg,
  },
  {
    name: "Tulsi Leaves",
    benefit: "Reduces stress and boosts immunity.",
    taste: "Herbal and earthy.",
    image: tulsiImg,
  },
  {
    name: "Ginger",
    benefit: "Soothes sore throat and improves digestion.",
    taste: "Hot and zesty.",
    image: freshGingerImg,
  },
  {
    name: "Nutmeg",
    benefit: "Promotes relaxation and sleep.",
    taste: "Warm and nutty.",
    image: nutmegImg,
  },
  {
    name: "Dry Rose Petals",
    benefit: "Soothing to the nerves and skin.",
    taste: "Floral and delicate.",
    image: rosePetalsImg,
  },
];

function HomePage() {
  return (
    <Box>
      <Box
        sx={{
          backgroundImage: `url(${heroChaiImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "70vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center",
        }}
      >
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          sx={{ backgroundColor: "rgba(0,0,0,0.5)", p: 4, borderRadius: 2 }}
        >
          <Typography variant="h3" fontWeight={700}>
            Welcome to Chai+
          </Typography>
          <Typography variant="h6" mt={2}>
            Where tradition meets taste – handcrafted masalas for every mood.
          </Typography>
        </Box>
      </Box>

      <Container sx={{ py: 6 }}>
        <Typography
          variant="h4"
          gutterBottom
          fontWeight={700}
          color="primary.dark"
          sx={{ textAlign: "center", mb: 6 }}
        >
          Featured Chai Masalas
        </Typography>
        <Grid container spacing={4}>
          {chaiTypes.map((type, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                sx={{
                  height: "100%",
                  width: 350,
                  backgroundColor: "#fff3e0",
                }}
              >
                <CardMedia
                  component="img"
                  image={type.image}
                  alt={type.title}
                  sx={{
                    maxHeight: 560,
                    width: "auto",
                    objectFit: "contain",
                    mx: "auto",
                    mt: 2,
                  }}
                />
                <CardContent>
                  <Typography variant="h6" fontWeight={600}>
                    {type.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {type.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box
        id="ingredients-section"
        sx={{
          position: "relative",
          overflow: "hidden",
          pt: 10,
          pb: 6,
          backgroundAttachment: "fixed",
          backgroundImage: `url(${parallaxBgImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            bgcolor: "rgba(255, 255, 255, 0.85)",
            backdropFilter: "blur(2px)",
            zIndex: 1,
          },
        }}
      >
        <Container sx={{ position: "relative", zIndex: 2 }}>
          <Typography
            variant="h4"
            gutterBottom
            fontWeight={700}
            color="primary.dark"
            sx={{ textAlign: "center", mb: 6 }}
          >
            Ingredients & Their Magic
          </Typography>

          {ingredients.map((ing, index) => (
            <Grid
              container
              spacing={4}
              key={index}
              direction={index % 2 === 0 ? "row" : "row-reverse"}
              alignItems="center"
              sx={{ mb: 6, height: "fit-conten" }}
            >
              <Grid item xs={12} md={6} sx={{ m: 0, p: 0 }}>
                <Box
                  component="img"
                  src={ing.image}
                  alt={ing.name}
                  sx={{
                    width: "100%",
                    borderRadius: 3,
                    boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
                    objectFit: "cover",
                    height: 250,
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <Box
                  sx={{
                    background: "rgba(255, 255, 255, 0.6)",
                    borderRadius: 3,
                    p: 3,
                    boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(255, 255, 255, 0.4)",
                    height: 200,
                    overflow: "auto",
                  }}
                >
                  <Chip
                    label={ing.name}
                    sx={{
                      mb: 2,
                      backgroundColor: "#6b4226",
                      color: "white",
                      fontSize: 16,
                      fontWeight: 700,
                    }}
                  />

                  <Typography variant="body1" color="text.secondary">
                    Taste: {ing.taste}
                  </Typography>

                  <Typography variant="body1" color="text.secondary">
                    Benefit: {ing.benefit}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          ))}
        </Container>
      </Box>
    </Box>
  );
}

export default HomePage;
