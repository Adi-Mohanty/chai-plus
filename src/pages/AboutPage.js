import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  Button,
} from "@mui/material";
import { motion } from "framer-motion";
import chaiSteamBgImg from "../assets/img/chai-steam-bg.jpeg";
import NaturePeopleIcon from "@mui/icons-material/NaturePeople";
import CountertopsIcon from "@mui/icons-material/Countertops";
import MedicationLiquidIcon from "@mui/icons-material/MedicationLiquid";
import AddHomeWorkIcon from "@mui/icons-material/AddHomeWork";
import TeaIcon from "@mui/icons-material/LocalCafe";
import VolunteerActivismIcon from "@mui/icons-material/VolunteerActivism";
import ScienceIcon from "@mui/icons-material/Science";
import LocalDrinkIcon from "@mui/icons-material/LocalDrink";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

function AboutPage() {
  const shortHistoryCards = [
    {
      title: "Started in a home kitchen",
      text: "With just a passion for the perfect chai.",
      icon: <CountertopsIcon sx={{ fontSize: 40, color: "#8B0000" }} />,
      delay: 0.2,
    },
    {
      title: "Launched first blend",
      text: "Introducing our signature Classic Chai Masala.",
      icon: <MedicationLiquidIcon sx={{ fontSize: 40, color: "#8B0000" }} />,
      delay: 0.4,
    },
    {
      title: "Expanded our artisan kitchen",
      text: "Scaling the process while staying true to our handcrafted roots.",
      icon: <AddHomeWorkIcon sx={{ fontSize: 40, color: "#8B0000" }} />,
      delay: 0.55,
    },
    {
      title: "Chai lovers in 15+ countries",
      text: "From local cafés to international kitchens.",
      icon: <TeaIcon sx={{ fontSize: 40, color: "#8B0000" }} />,
      delay: 0.7,
    },
  ];

  const founders = [
    {
      img: "/founder1.jpg",
      quote:
        "All I wanted was the perfect evening chai. The rest brewed itself.",
      name: "Founder 1",
      role: "Product Development",
      linkedin: "https://www.linkedin.com/in/adimohanty/",
    },
    {
      img: "/founder2.jpg",
      quote:
        "A perfect product deserves the perfect partnership, and together, we made it happen.",
      name: "Founder 2",
      role: "Marketing & Sales",

      linkedin:
        "https://www.linkedin.com/in/krushnadweipayan-pradhan-482103273/",
    },
  ];

  const motto = [
    {
      icon: <NaturePeopleIcon sx={{ fontSize: 32, color: "#6B4226" }} />,
      title: "100% Natural Ingredients",
      desc: "Grown in the Himalayan foothills with utmost care.",
    },
    {
      icon: <VolunteerActivismIcon sx={{ fontSize: 32, color: "#6B4226" }} />,
      title: "Ethically Sourced",
      desc: "Our farmers are partners, not suppliers.",
    },
    {
      icon: <ScienceIcon sx={{ fontSize: 32, color: "#6B4226" }} />,
      title: "No Preservatives",
      desc: "Pure flavor, never a chemical additive.",
    },
    {
      icon: <LocalDrinkIcon sx={{ fontSize: 32, color: "#6B4226" }} />,
      title: "Small Batch Blending",
      desc: "Handcrafted in limited runs for peak freshness.",
    },
  ];

  return (
    <Box>
      <Box
        sx={{
          height: "90vh",
          backgroundImage: `url(${chaiSteamBgImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          color: "white",
          backgroundBlendMode: "overlay",
          backgroundColor: "rgba(255, 248, 220, 0.2)",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{ fontSize: "3rem", fontWeight: 700 }}
        >
          Crafted with Love. Steeped in Tradition.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{ fontSize: "1.2rem", marginTop: 16 }}
        >
          Our journey into the world of Masala Chai blends.
        </motion.p>
      </Box>

      <Box sx={{ px: 4, pt: 4 }}>
        <Typography variant="h4" align="center" gutterBottom color="#8B4513">
          Our Blending Story
        </Typography>

        <Box sx={{ position: "relative", mt: 4 }}>
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            transition={{ duration: 1.5 }}
            style={{
              position: "absolute",
              left: "50%",
              top: 0,
              bottom: 0,
              width: "4px",
              background: "#8B0000",
              marginLeft: "-2px",
              zIndex: 0,
            }}
          />

          {shortHistoryCards.map((step, index) => (
            <Box
              key={index}
              sx={{
                position: "relative",
                mb: 10,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexDirection: {
                  xs: "row",
                  //   md: "row",
                },
              }}
            >
              <Box
                sx={{
                  width: { xs: "100%", md: "45%" },
                  display: "flex",
                  justifyContent: { md: "flex-end", xs: "center" },
                  zIndex: 1,
                  textAlign: "right",
                  visibility: index % 2 === 0 ? "visible" : "hidden",
                }}
              >
                {index % 2 === 0 && (
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: step.delay, duration: 0.6 }}
                    style={{ maxWidth: "90%" }}
                  >
                    <Box
                      sx={{
                        backgroundColor: "#FFF3E0",
                        borderRadius: 2,
                        boxShadow: 3,
                        p: 3,
                      }}
                    >
                      <Typography variant="h6">{step.title}</Typography>
                      <Typography variant="body2">{step.text}</Typography>
                    </Box>
                  </motion.div>
                )}
              </Box>

              <Box
                sx={{
                  position: "absolute",
                  left: "50%",
                  transform: "translateX(-50%)",
                  zIndex: 2,
                  top: "50%",
                  mt: "-35px",
                }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: step.delay + 0.2, duration: 0.5 }}
                  style={{
                    backgroundColor: "#FFF3E0",
                    borderRadius: "50%",
                    width: "70px",
                    height: "70px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow:
                      index % 2 === 0
                        ? "3px 0 10px rgba(0,0,0,0.4)"
                        : "-3px 0 10px rgba(0,0,0,0.4)",
                  }}
                >
                  {step.icon}
                </motion.div>
              </Box>

              <Box
                sx={{
                  width: { xs: "100%", md: "45%" },
                  display: "flex",
                  justifyContent: { md: "flex-start", xs: "center" },
                  zIndex: 1,
                  textAlign: "left",
                  visibility: index % 2 !== 0 ? "visible" : "hidden",
                }}
              >
                {index % 2 !== 0 && (
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: step.delay, duration: 0.6 }}
                    style={{ maxWidth: "90%" }}
                  >
                    <Box
                      sx={{
                        backgroundColor: "#FFF3E0",
                        borderRadius: 2,
                        boxShadow: 3,
                        p: 3,
                      }}
                    >
                      <Typography variant="h6">{step.title}</Typography>
                      <Typography variant="body2">{step.text}</Typography>
                    </Box>
                  </motion.div>
                )}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Signature Blends Section */}
      {/* <Box sx={{ px: 4, py: 6 }}>
        <Typography variant="h4" align="center" gutterBottom color="#8B4513">
          Signature Blends
        </Typography>
        <Grid container spacing={4} justifyContent="center">
          {["Bold Kadak", "Ayurvedic Calm", "Kolkata Street Spice"].map(
            (blend, i) => (
              <Grid item xs={12} md={4} key={i}>
                <motion.div whileHover={{ scale: 1.05 }}>
                  <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
                    <CardContent>
                      <Typography variant="h6" gutterBottom>
                        {blend}
                      </Typography>
                      <Typography variant="body2">
                        {blend === "Bold Kadak" &&
                          "Strong, spicy, and energizing."}
                        {blend === "Ayurvedic Calm" &&
                          "Herbal, soothing with tulsi and fennel."}
                        {blend === "Kolkata Street Spice" &&
                          "Zesty, with black pepper and cardamom."}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            )
          )}
        </Grid>
      </Box> */}

      {/* Founder's Story */}
      {/* <Box sx={{ px: 4, py: 6 }}>
        <Grid container spacing={4} justifyContent="center">
          {founders.map((f, idx) => (
            <Grid item xs={12} md={6} key={idx}>
              <Card
                sx={{
                  borderRadius: 3,
                  boxShadow: 3,
                  height: "100%",
                  width: "600px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  bgcolor: "#FFF3E0",
                }}
              >
                <CardContent sx={{ textAlign: "center" }}>
                  <Avatar
                    src={f.img}
                    sx={{ width: 100, height: 100, mx: "auto", mb: 2 }}
                  />
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: "'Dancing Script', cursive",
                      fontStyle: "italic",
                      mb: 1,
                    }}
                  >
                    “{f.quote}”
                  </Typography>
                  <Typography variant="subtitle2" color="text.secondary">
                    — <strong>{f.name}</strong>, {f.role}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box> */}

      <Box sx={{ px: 4, pb: 6, pt: 0 }}>
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          color="#8B4513"
          sx={{ mb: 4 }}
        >
          Our Founders
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          {founders.map((f, idx) => (
            <Grid item xs={12} md={6} key={idx}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card
                  sx={{
                    borderRadius: 3,
                    boxShadow: 3,
                    bgcolor: "#FFF3E0",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    p: 4,
                    width: "425px",
                  }}
                >
                  <Avatar src={f.img} sx={{ width: 100, height: 100, mb: 2 }} />
                  <Typography
                    variant="body1"
                    sx={{
                      fontFamily: "'Dancing Script', cursive",
                      fontStyle: "italic",
                      mb: 1,
                      textAlign: "center",
                    }}
                  >
                    “{f.quote}”
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: "'Dancing Script', cursive",
                      fontWeight: 700,
                      mb: 2,
                    }}
                  >
                    {f.name}
                  </Typography>
                  <Typography variant="subtitle2" color="text.secondary" mb={2}>
                    {f.role}
                  </Typography>
                  <Button
                    variant="outlined"
                    startIcon={<LinkedInIcon />}
                    href={f.linkedin}
                    target="_blank"
                    sx={{
                      fontFamily: "'Dancing Script', cursive",
                      textTransform: "none",
                      borderColor: "#8B4513",
                      color: "#8B4513",
                      "&:hover": {
                        borderColor: "#6b4226",
                        backgroundColor: "#fff8e1",
                      },
                    }}
                  >
                    View LinkedIn
                  </Button>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box sx={{ px: 4, py: 6, backgroundColor: "#FFF8E1" }}>
        <Grid container spacing={4} justifyContent="center">
          {motto.map((item, idx) => (
            <Grid item xs={12} sm={6} md={3} key={idx}>
              <Box textAlign="center">
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    mx: "auto",
                    mb: 2,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #FFF3E0, #FFE0B2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: 2,
                  }}
                >
                  {item.icon}
                </Box>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.desc}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Call-to-Action Footer */}
      {/* <Box
        sx={{
          px: 4,
          py: 6,
          backgroundColor: "#FFF8E1",
          textAlign: "center",
        }}
      >
        <Typography variant="h5" gutterBottom>
          Join the Chai Movement
        </Typography>
        <Typography variant="body1" mb={2}>
          Subscribe, explore our blends, or dive into our blog.
        </Typography>
      </Box> */}
    </Box>
  );
}

export default AboutPage;
