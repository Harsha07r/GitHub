import React, { useState } from "react";
import Navbar from "./components/Navbar";
import HeroBanner from "./components/HeroBanner";
import BestSeller from "./components/BestSeller";
import { CartSidebar } from "./components/CartSidebar";
import { CartProvider } from "./CartContext";
import { Toaster } from "react-hot-toast";

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <CartProvider>
      <div className="bg-light">
        <Navbar onCartClick={() => setIsCartOpen(true)} />

        <HeroBanner />
        <BestSeller />
        <CartSidebar
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
        />

        <Toaster position="top-right" />
      </div>
    </CartProvider>
  );
}

export default App;
