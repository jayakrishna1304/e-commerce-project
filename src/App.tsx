import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";

import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { SearchProvider } from "./context/SearchContext";

function App() {
  return (
    <BrowserRouter>
      <SearchProvider>
        <WishlistProvider>
          <CartProvider>

            <Navbar />

            <Routes>
              <Route
                path="/"
                element={<Home />}
              />

              <Route
                path="/products"
                element={<Products />}
              />

              <Route
                path="/product/:id"
                element={<ProductDetails />}
              />

              <Route
                path="/cart"
                element={<Cart />}
              />

              <Route
                path="/wishlist"
                element={<Wishlist />}
              />

              <Route
                path="/contact"
                element={<Contact />}
              />

              <Route
                path="/profile"
                element={<Profile />}
              />

              <Route
                path="/admin"
                element={<Admin />}
              />
            </Routes>

            <Footer />

          </CartProvider>
        </WishlistProvider>
      </SearchProvider>
    </BrowserRouter>
  );
}

export default App;