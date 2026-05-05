import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Menu from "./components/Menu";
import About from "./components/About";
import Product from "./components/Product";
import Review from "./components/Review";
import Cart from "./components/Cart";
import { CartProvider } from "./contexts/CartContext";
import Footer from "./components/Footer";

const App = () => {
  return (
    <CartProvider>
      <div>
        <Navbar />

        <main>
          <div id="home">
            <Home />
          </div>

          <div id="menu">
            <Menu />
          </div>

          <div id="about">
            <About />
          </div>

          <div id="products">
            <Product />
          </div>

          <div id="review">
            <Review />
          </div>
          <div id="cart">
            <Cart />
          </div>
        </main>

        <Footer />
      </div>
    </CartProvider>
  );
};

export default App;

