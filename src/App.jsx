import { useState } from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Stats from "./components/stats";
import Products from "./components/Products";
import Cart from "./components/Cart";
import Steps from "./components/Steps";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";
import data from "./data/products.json";

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (p) => setCart([...cart, p]);
  const remove = (id) => setCart(cart.filter(i => i.id !== id));
  const checkout = () => setCart([]);

  return (
    <>
      <Navbar cartCount={cart.length} />

      <div className="text-center my-4">
        <button onClick={() => setShowCart(false)}>Products</button>
        <button onClick={() => setShowCart(true)}>Cart</button>
      </div>

      {!showCart && (
        <>
          <Banner />
          <Stats />
          <Products products={data} addToCart={addToCart} />
          <Steps />
          <Pricing />
        </>
      )}

      {showCart && (
        <Cart cart={cart} remove={remove} checkout={checkout} />
      )}

      <Footer />
    </>
  );
}

export default App;
