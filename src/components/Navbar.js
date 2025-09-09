// import React, { useEffect, useRef, useState } from "react";
// import {
//   AppBar,
//   Toolbar,
//   Typography,
//   IconButton,
//   Box,
//   Button,
//   Drawer,
//   List,
//   ListItem,
//   ListItemText,
//   useTheme,
//   useMediaQuery,
// } from "@mui/material";
// import MenuIcon from "@mui/icons-material/Menu";
// import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
// import logo from "../assets/img/Logo.png";
// // import logo from "../assets/img/Untitled design (1).png";
// import { getCurrentUser, getCurrentUserAsync } from "../utils/auth";
// import { onAuthStateChanged } from "firebase/auth";
// import { auth } from "../firebase/config";

// const Navbar = () => {
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down("md"));
//   const [drawerOpen, setDrawerOpen] = useState(false);
//   const [user, setUser] = useState(null);

//   const navigate = useNavigate();
//   const location = useLocation();

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       if (currentUser) {
//         console.log("currentUserrrr: ", currentUser);
//         setUser({
//           name: currentUser.displayName,
//           email: currentUser.email,
//           uid: currentUser.uid,
//         });
//       } else {
//         setUser(null);
//       }
//     });

//     return () => unsubscribe();
//   }, []);

//   const navItems = [
//     { label: "Home", path: "/" },
//     { label: "About", path: "/about" },
//     { label: "Products", path: "/products" },
//     { label: "Ingredients", path: "/#ingredients-section" },
//     { label: "Contact", path: "/contact" },
//     { label: "Stories", path: "/stories" },
//     { label: "Orders", path: "/orders" },

//     ...(user
//       ? [{ label: "Profile", path: "/profile" }]
//       : [{ label: "Login", path: "/login" }]),
//   ];

//   const handleNavigation = (item) => {
//     const { path } = item;
//     const [pathname, hash] = path.split("#");

//     if (hash) {
//       navigate(`${pathname}#${hash}`);
//     } else {
//       navigate(pathname);
//       if (pathname === "/") {
//         window.scrollTo({ top: 0, behavior: "smooth" });
//       }
//     }
//   };

//   const toggleDrawer = (open) => () => {
//     setDrawerOpen(open);
//   };

//   useEffect(() => {
//     if (location.hash) {
//       const el = document.getElementById(location.hash.substring(1));
//       if (el) {
//         setTimeout(() => {
//           el.scrollIntoView({ behavior: "smooth" });
//         }, 100);
//       }
//     }
//   }, [location]);

//   return (
//     <>
//       <AppBar position="sticky" sx={{ backgroundColor: "#FFFFFF" }}>
//         <Toolbar>
//           <Box
//             component={RouterLink}
//             to="/"
//             sx={{ flexGrow: 1, textDecoration: "none" }}
//           >
//             <Box
//               component="img"
//               src={logo}
//               alt="Chai Plus Logo"
//               sx={{
//                 height: 60,
//                 width: "auto",
//               }}
//             />
//           </Box>

//           {isMobile ? (
//             <>
//               <IconButton onClick={toggleDrawer(true)}>
//                 <MenuIcon fontSize="large" sx={{ color: "#9A3907" }} />
//               </IconButton>
//               <Drawer
//                 anchor="right"
//                 open={drawerOpen}
//                 onClose={toggleDrawer(false)}
//               >
//                 <Box
//                   sx={{ width: 250 }}
//                   role="presentation"
//                   onClick={toggleDrawer(false)}
//                   onKeyDown={toggleDrawer(false)}
//                 >
//                   <List>
//                     {navItems.map((item) => {
//                       const [pathname, hash] = item.path.split("#");
//                       const isActive =
//                         location.pathname === pathname &&
//                         (location.hash === `#${hash}` ||
//                           (!hash && !location.hash));

//                       return (
//                         <ListItem
//                           button
//                           key={item.label}
//                           onClick={() => handleNavigation(item)}
//                           sx={{
//                             backgroundColor: isActive
//                               ? "#F5DEB3"
//                               : "transparent",
//                           }}
//                         >
//                           <ListItemText
//                             primary={item.label}
//                             primaryTypographyProps={{
//                               fontWeight: isActive ? 700 : 500,
//                               color: "#8B4513",
//                             }}
//                           />
//                         </ListItem>
//                       );
//                     })}
//                   </List>
//                 </Box>
//               </Drawer>
//             </>
//           ) : (
//             <Box>
//               {navItems.map((item) => {
//                 const [pathname, hash] = item.path.split("#");
//                 const isActive =
//                   location.pathname === pathname &&
//                   (location.hash === `#${hash}` || (!hash && !location.hash));

//                 return (
//                   <Button
//                     key={item.label}
//                     onClick={() => handleNavigation(item)}
//                     sx={{
//                       color: isActive ? "#B22222" : "#8B4513",
//                       marginLeft: 2,
//                       fontWeight: isActive ? 700 : 600,
//                       borderBottom: isActive ? "2px solid #B22222" : "none",
//                       borderRadius: 0,
//                     }}
//                   >
//                     {item.label}
//                   </Button>
//                 );
//               })}
//             </Box>
//           )}
//         </Toolbar>
//       </AppBar>
//     </>
//   );
// };

// export default Navbar;



import React, { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/img/Logo.png";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../firebase/config";
import { doc, getDoc } from "firebase/firestore";

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [userType, setUserType] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser({
          name: currentUser.displayName,
          email: currentUser.email,
          uid: currentUser.uid,
        });

        // ✅ Fetch user type from Firestore
        try {
          const userDocRef = doc(db, "users", currentUser.uid);
          const userDoc = await getDoc(userDocRef);
          if (userDoc.exists()) {
            setUserType(userDoc.data().type || null);
          }
        } catch (error) {
          console.error("Error fetching user type:", error);
        }
      } else {
        setUser(null);
        setUserType(null);
      }
    });

    return () => unsubscribe();
  }, []);

  // ✅ Build nav items dynamically
  const navItems = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Products", path: "/products" },
    { label: "Ingredients", path: "/#ingredients-section" },
    { label: "Contact", path: "/contact" },
    { label: "Stories", path: "/stories" },
    ...(userType === "admin" ? [{ label: "Orders", path: "/orders" }] : []), // ✅ Only for admins
    ...(user
      ? [{ label: "Profile", path: "/profile" }]
      : [{ label: "Login", path: "/login" }]),
  ];

  const handleNavigation = (item) => {
    const { path } = item;
    const [pathname, hash] = path.split("#");

    if (hash) {
      navigate(`${pathname}#${hash}`);
    } else {
      navigate(pathname);
      if (pathname === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.substring(1));
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, [location]);

  return (
    <>
      <AppBar position="sticky" sx={{ backgroundColor: "#FFFFFF" }}>
        <Toolbar>
          <Box
            component={RouterLink}
            to="/"
            sx={{ flexGrow: 1, textDecoration: "none" }}
          >
            <Box
              component="img"
              src={logo}
              alt="Chai Plus Logo"
              sx={{
                height: 60,
                width: "auto",
              }}
            />
          </Box>

          {isMobile ? (
            <>
              <IconButton onClick={toggleDrawer(true)}>
                <MenuIcon fontSize="large" sx={{ color: "#9A3907" }} />
              </IconButton>
              <Drawer
                anchor="right"
                open={drawerOpen}
                onClose={toggleDrawer(false)}
              >
                <Box
                  sx={{ width: 250 }}
                  role="presentation"
                  onClick={toggleDrawer(false)}
                  onKeyDown={toggleDrawer(false)}
                >
                  <List>
                    {navItems.map((item) => {
                      const [pathname, hash] = item.path.split("#");
                      const isActive =
                        location.pathname === pathname &&
                        (location.hash === `#${hash}` ||
                          (!hash && !location.hash));

                      return (
                        <ListItem
                          button
                          key={item.label}
                          onClick={() => handleNavigation(item)}
                          sx={{
                            backgroundColor: isActive
                              ? "#F5DEB3"
                              : "transparent",
                          }}
                        >
                          <ListItemText
                            primary={item.label}
                            primaryTypographyProps={{
                              fontWeight: isActive ? 700 : 500,
                              color: "#8B4513",
                            }}
                          />
                        </ListItem>
                      );
                    })}
                  </List>
                </Box>
              </Drawer>
            </>
          ) : (
            <Box>
              {navItems.map((item) => {
                const [pathname, hash] = item.path.split("#");
                const isActive =
                  location.pathname === pathname &&
                  (location.hash === `#${hash}` || (!hash && !location.hash));

                return (
                  <Button
                    key={item.label}
                    onClick={() => handleNavigation(item)}
                    sx={{
                      color: isActive ? "#B22222" : "#8B4513",
                      marginLeft: 2,
                      fontWeight: isActive ? 700 : 600,
                      borderBottom: isActive ? "2px solid #B22222" : "none",
                      borderRadius: 0,
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Box>
          )}
        </Toolbar>
      </AppBar>
    </>
  );
};

export default Navbar;
