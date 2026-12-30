import { Routes, Route, Link } from 'react-router-dom';
import './App.css';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import CartItem from './CartItem.jsx';

function LandingPage() {
  return (
    <div className="landing">
      <div className="landing-overlay">
        <h1 className="landing-title">Welcome to Paradise Nursery</h1>
        <AboutUs />
        <Link to="/products" className="get-started">Get Started</Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/products" element={<ProductList />} />
      <Route path="/cart" element={<CartItem />} />
    </Routes>
  );
}
