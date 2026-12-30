import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { selectCartCount } from './CartSlice.jsx';

export default function Header() {
  const count = useSelector(selectCartCount);
  return (
    <header className="site-header">
      <div className="brand">
        <span className="logo">🌿</span>
        <div>
          <Link to="/" className="brand-name">Paradise Nursery</Link>
          <p className="tagline">Bring the outdoors in.</p>
        </div>
      </div>
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/products">Plants</Link>
        <Link to="/cart" className="cart-link">
          <span className="cart-icon">🛒</span>
          <span className="cart-count">{count}</span>
        </Link>
      </nav>
    </header>
  );
}
