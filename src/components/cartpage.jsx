// src/pages/Cart.jsx

import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import "../stylingPart/cart.css";

// ✅ Import your Redux actions correctly
import {
  increaseQty,
  decreaseQty,
  removeItem,
  updateTotal,
} from "../Redux/features/cartSlice";

function Cart() {
  const cartItems = useSelector((state) => state.cart.arr);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // ✅ Use separate handlers to avoid shadowing imported names
  const handleIncrease = (id) => {
    dispatch(increaseQty(id));
  };

  const handleDecrease = (id) => {
    dispatch(decreaseQty(id));
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const taxAndFee = 31;
  const totalPayable = subTotal + taxAndFee;

  // ✅ Update total amount in Redux store
  useEffect(() => {
    dispatch(updateTotal(totalPayable));
  }, [totalPayable, dispatch]);

  return (
    <div className="cart-container">
      <h2 className="cart-heading">🛒 Your Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <>
          <p className="empty-cart">Your cart is empty 😞</p>
          <button onClick={() => navigate("/home")} className="home-button">
            🏠 Go to Home
          </button>
          <br />
          <br />
          <button onClick={() => navigate(-1)} className="recent-button">
            To Recent Page📄
          </button>
        </>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} className="item-image" />
              <div className="item-details">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <p className="item-price">
                  💸 Price: ₹{item.price} × {item.quantity} = ₹
                  {item.price * item.quantity}
                </p>

                <div className="quantity-controls">
                  <button
                    onClick={() => handleDecrease(item.id)}
                    disabled={item.quantity === 1}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleIncrease(item.id)}>+</button>
                </div>

                {/* ✅ Remove button */}
                <button
                  onClick={() => dispatch(removeItem(item.id))}
                  className="remove-item-button"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="payment-summary">
            <h3>🧾 Payment Summary</h3>
            <p>Total Items: {totalItems}</p>
            <p>Subtotal: ₹{subTotal}</p>
            <p>Tax & Fee: ₹{taxAndFee}</p>
            <p className="total-payable">
              <strong>Total Amount Payable: ₹{totalPayable}</strong>
            </p>
            <button onClick={() => navigate("/payment")} className="buy-button">
              ✅ Buy Now
            </button>
          </div>

          <br />
          <br />
          <button onClick={() => navigate("/home")} className="home-button">
            🏠 Go to Home
          </button>
          <br />
          <br />
          <button onClick={() => navigate(-1)} className="recent-button">
            To Recent Page📄
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
