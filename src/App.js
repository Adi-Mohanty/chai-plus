import { ThemeProvider } from "@mui/material/styles";
import theme from "./styles/theme";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import ContactPage from "./pages/ContactPage";
import ScrollToTop from "./components/ScrollToTop";
import AboutPage from "./pages/AboutPage";
import AuthPage from "./pages/AuthPage";
import ProfilePage from "./pages/ProfilePage";
import ProductsPage from "./pages/ProductsPage";
import StoriesPage from "./pages/StoriesPage";
import PostStoryPage from "./pages/PostStoriesPage";
import PostStoriesPage from "./pages/PostStoriesPage";
import AdminOrdersPage from "./pages/AdminOrdersPage";
import testIsAdmin from "./components/TestAdmin";
import { useEffect } from "react";

function App() {

  // useEffect(() => {
  //   console.log("lalalalalalalalalalalal")
  //   testIsAdmin(); 
  // }, []);


  return (
    <ThemeProvider theme={theme}>
      <Router>
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/stories" element={<StoriesPage />} />
          <Route path="/stories/create-story" element={<PostStoriesPage />} />
          <Route path="/orders" element={<AdminOrdersPage />} />
        </Routes>
        <Footer />
      </Router>
    </ThemeProvider>
  );
}

export default App;
