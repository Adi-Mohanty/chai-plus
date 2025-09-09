// import React from "react";
// import { Box, Typography, CircularProgress } from "@mui/material";
// import { motion } from "framer-motion";
// import chaiGlass from "../assets/img/chai-glass-no-bg.png";

// const LoadingPage = () => {
//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         width: "100%",
//         background: "linear-gradient(135deg, #5C2C06, #D99E59)",
//         display: "flex",
//         flexDirection: "column",
//         justifyContent: "center",
//         alignItems: "center",
//         color: "#fff",
//         textAlign: "center",
//         px: 2,
//       }}
//     >
//       <motion.div
//         initial={{ opacity: 0, scale: 0.9 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 0.8 }}
//         style={{
//           display: "flex",
//           flexDirection: "column",
//           alignItems: "center",
//         }}
//       >
//         {/* Optional Chai Glass Icon */}
//         <motion.img
//           src={chaiGlass}
//           alt="Chai Glass"
//           style={{ width: 100, marginBottom: 24 }}
//           animate={{
//             y: [0, -10, 0],
//           }}
//           transition={{
//             duration: 1.5,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//         />

//         <Typography variant="h4" sx={{ mb: 2, fontWeight: "bold" }}>
//           Brewing your Chai...
//         </Typography>

//         <Typography variant="body1" sx={{ mb: 3 }}>
//           Please wait while we stir the perfect blend 🍵
//         </Typography>

//         <CircularProgress
//           size={48}
//           sx={{ color: "#fff", animationDuration: "1s" }}
//         />
//       </motion.div>
//     </Box>
//   );
// };

// export default LoadingPage;

import React from "react";
import { Box, Typography, CircularProgress } from "@mui/material";
import { motion } from "framer-motion";
import chaiGlass from "../assets/img/chai-glass-no-bg.png";

const LoadingPage = () => {
  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 1300,
        width: "100vw",
        height: "100vh",
        background: "rgba(0, 0, 0, 0.5)",
        backdropFilter: "blur(4px)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        px: 2,
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          backgroundColor: "#5C2C06",
          borderRadius: "12px",
          padding: "2rem",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <motion.img
          src={chaiGlass}
          alt="Chai Glass"
          style={{ width: 100, marginBottom: 24 }}
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
          Brewing your Chai...
        </Typography>

        <Typography variant="body1" sx={{ mb: 3 }}>
          Please wait while we stir the perfect blend 🍵
        </Typography>

        <CircularProgress
          size={48}
          sx={{ color: "#fff", animationDuration: "1s" }}
        />
      </motion.div>
    </Box>
  );
};

export default LoadingPage;
