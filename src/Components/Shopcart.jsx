import React, { useState } from "react";
import "./Shopcart.css";

const products = [
  { id: 1, name: "Wireless Headphones", price: 2999, image: "https://media.istockphoto.com/id/2204825940/photo/wireless-headphone.jpg?b=1&s=612x612&w=0&k=20&c=Lh8JQ5tSvqGagVl6zh2FXkhubTSg4_-ZfMLPRLYbxbk=" },
  { id: 2, name: "Smart Watch", price: 4999, image: "https://images.pexels.com/photos/277406/pexels-photo-277406.jpeg" },
  { id: 3, name: "Bluetooth Speaker", price: 1999, image: "https://images.pexels.com/photos/14309806/pexels-photo-14309806.jpeg" },
  { id: 4, name: "Gaming Mouse", price: 1299, image: "https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg" },

  { id: 5, name: "Keyboard", price: 3499, image: "https://images.pexels.com/photos/392018/pexels-photo-392018.jpeg" },
  { id: 6, name: "Laptop Stand", price: 1499, image: "https://images.pexels.com/photos/968631/pexels-photo-968631.jpeg" },
  { id: 7, name: "USB‑C Hub", price: 999, image: "https://images.pexels.com/photos/4195408/pexels-photo-4195408.jpeg" },
  { id: 8, name: "Web Camera", price: 2599, image: "https://images.pexels.com/photos/29292011/pexels-photo-29292011.jpeg" },

  { id: 9, name: "Noise Cancelling Earbuds", price: 3799, image: "https://images.pexels.com/photos/6867253/pexels-photo-6867253.jpeg" },
  { id: 10, name: "Portable SSD", price: 5999, image: "https://images.pexels.com/photos/2942361/pexels-photo-2942361.jpeg" },
  { id: 11, name: "Power Bank", price: 1899, image: "https://images.pexels.com/photos/10104600/pexels-photo-10104600.jpeg" },
  { id: 12, name: "Fitness Band", price: 2499, image: "https://images.pexels.com/photos/4506166/pexels-photo-4506166.jpeg" },

  { id: 13, name: "Smart Phone Holder", price: 799, image: "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg" },
  { id: 14, name: "Desk Lamp", price: 1699, image: "https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg" },
  { id: 15, name: "Wireless Charger", price: 2299, image: "https://images.pexels.com/photos/7742585/pexels-photo-7742585.jpeg" },
  { id: 16, name: "VR Headset", price: 8999, image: "https://images.pexels.com/photos/3761125/pexels-photo-3761125.jpeg" }
];





const Shopcart = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    // Check if already in cart
    const exist = cart.find((item) => item.id === product.id);
    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const increaseQty = (id) => {
    setCart(
      cart.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item))
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <section className="shop-layout">

      {/* LEFT SIDE – PRODUCTS */}
      <div className="products-section">
        <h2>Products</h2>
        <div className="products-wrapper">
          {products.map((product) => (
            <div className="glass-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
              <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT SIDE – CART */}
      <div className="cart-section">
        <h2>Cart</h2>
        {cart.length === 0 && <p>No items added</p>}

        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <div>
              <strong>{item.name}</strong>
              <p>₹{item.price}</p>
            </div>
            <div className="cart-controls">
              <button onClick={() => decreaseQty(item.id)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => increaseQty(item.id)}>+</button>
              <button className="remove-btn" onClick={() => removeItem(item.id)}>✕</button>
            </div>
          </div>
        ))}

        {cart.length > 0 && <h3 className="total">Total: ₹{total}</h3>}
      </div>
    </section>
  );
};

export default Shopcart;
