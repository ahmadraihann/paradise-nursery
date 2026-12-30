import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import Header from './Header.jsx';
import {
  selectCartItems,
  selectCartCount,
  selectCartTotal,
  removeItem,
  updateQuantity,
} from './CartSlice.jsx';

export default function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);
  const [showComingSoon, setShowComingSoon] = useState(false);

  return (
    <div className="page">
      <Header />
      <main className="cart-main">
        <h2 className="page-title">Shopping Cart</h2>

        <div className="cart-summary">
          <p>Total Plants: <strong>{count}</strong></p>
          <p>Total Cost: <strong>${total}</strong></p>
        </div>

        {items.length === 0 ? (
          <p className="empty-cart">Your cart is empty.</p>
        ) : (
          <div className="cart-list">
            {items.map((item) => (
              <div className="cart-card" key={item.id}>
                <img src={item.img} alt={item.name} className="cart-img" />
                <div className="cart-detail">
                  <h4 className="plant-name">{item.name}</h4>
                  <p className="unit-price">Unit Price: ${item.price}</p>
                  <p className="subtotal">Subtotal: ${item.price * item.quantity}</p>
                  <div className="qty-controls">
                    <button className="qty-btn" onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>−</button>
                    <span className="qty-value">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</button>
                  </div>
                </div>
                <button className="delete-btn" onClick={() => dispatch(removeItem(item.id))}>Delete</button>
              </div>
            ))}
          </div>
        )}

        <div className="cart-actions">
          <Link to="/products" className="continue-btn">Continue Shopping</Link>
          <button className="checkout-btn" onClick={() => setShowComingSoon(true)}>
            Checkout
          </button>
        </div>

        {showComingSoon && (
          <p className="coming-soon">Coming Soon</p>
        )}
      </main>
    </div>
  );
}
