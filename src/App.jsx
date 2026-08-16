import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";
import AboutUs from "./pages/AboutUs";

import "./App.css";

function LandingPage() {
  return (
    <div className="landing-page">
      <div className="landing-content">
        <span className="welcome-text">
          🌿 PARADISE NURSERY
        </span>

        <h1>Welcome to Paradise Nursery</h1>

        <p>
          Discover beautiful plants and bring the
          beauty of nature into your home.
        </p>

        <Link
          to="/plants"
          className="get-started-button"
        >
          Get Started
        </Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<LandingPage />}
        />

        <Route
          path="/plants"
          element={<ProductList />}
        />

        <Route
          path="/cart"
          element={<CartItem />}
        />

        <Route
          path="/about"
          element={<AboutUs />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;