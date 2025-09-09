import { createTheme } from "@mui/material";

const theme = createTheme({
  palette: {
    primary: {
      main: "#8B4513", // chai brown
    },
    secondary: {
      main: "#F4A261", // masala spice orange
    },
    background: {
      default: "#FFF8F0",
    },
  },
  typography: {
    fontFamily: "Georgia, serif",
    h1: { fontWeight: 700 },
  },
});

export default theme;
