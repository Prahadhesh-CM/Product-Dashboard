import React, { useContext, useMemo } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, increaseQty, decreaseQty, removeFromCart } =
    useContext(CartContext);

  // 🧮 Calculate total price efficiently with useMemo
  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  return (
    <div className="page">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          <table
            style={{
              margin: "auto",
              borderCollapse: "collapse",
              width: "80%",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#007bff", color: "white" }}>
                <th style={{ padding: "10px" }}>Product</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Actions</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id} style={{ borderBottom: "1px solid #ddd" }}>
                  <td style={{ padding: "10px" }}>{item.name}</td>
                  <td>₹{item.price}</td>
                  <td>{item.qty}</td>
                  <td>
                    <button
                      onClick={() => increaseQty(item.id)}
                      style={{ marginRight: "5px" }}
                    >
                      ➕
                    </button>
                    <button
                      onClick={() => decreaseQty(item.id)}
                      style={{ marginRight: "5px" }}
                    >
                      ➖
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      style={{ color: "red" }}
                    >
                      ❌
                    </button>
                  </td>
                  <td>₹{item.price * item.qty}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 style={{ marginTop: "20px" }}>Grand Total: ₹{total}</h3>
        </>
      )}
    </div>
  );
};

export default Cart;
