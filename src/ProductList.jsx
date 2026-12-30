import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { addItem, selectCartItems } from './CartSlice.jsx';

import snakePlant from './assets/img/snake-plant.jpg';
import peaceLily from './assets/img/peace-lily.jpg';
import spiderPlant from './assets/img/spider-plant.jpg';
import lavender from './assets/img/lavender.jpg';
import jasmine from './assets/img/jasmine.jpg';
import rosemary from './assets/img/rosemary.jpg';
import aloeVera from './assets/img/aloe-vera.jpg';
import echeveria from './assets/img/echeveria.jpg';
import barrelCactus from './assets/img/barrel-cactus.jpg';
import monstera from './assets/img/monstera.jpg';
import pothos from './assets/img/pothos.jpg';
import fiddleLeaf from './assets/img/fiddle-leaf.jpg';

export const plantsArray = [
  // Air Purifying
  { id: 1, name: 'Snake Plant', price: 20, category: 'Air Purifying', img: snakePlant, description: 'A hardy, low-light plant that filters the air.' },
  { id: 2, name: 'Peace Lily', price: 18, category: 'Air Purifying', img: peaceLily, description: 'Elegant white blooms with powerful air-cleaning leaves.' },
  { id: 3, name: 'Spider Plant', price: 12, category: 'Air Purifying', img: spiderPlant, description: 'Fast-growing and easy to propagate.' },
  { id: 4, name: 'Boston Fern', price: 14, category: 'Air Purifying', img: spiderPlant, description: 'A lush fern that naturally humidifies a room.' },
  { id: 5, name: 'Rubber Fig', price: 25, category: 'Air Purifying', img: fiddleLeaf, description: 'Glossy leaves that help purify indoor air.' },
  { id: 6, name: 'Bamboo Palm', price: 28, category: 'Air Purifying', img: monstera, description: 'A tall palm known for cleaning indoor air.' },
  // Aromatic
  { id: 7, name: 'Lavender', price: 15, category: 'Aromatic', img: lavender, description: 'Fragrant purple flowers that calm the senses.' },
  { id: 8, name: 'Jasmine', price: 22, category: 'Aromatic', img: jasmine, description: 'Sweetly scented climbing vine.' },
  { id: 9, name: 'Rosemary', price: 10, category: 'Aromatic', img: rosemary, description: 'Aromatic herb great for the kitchen.' },
  { id: 10, name: 'Mint', price: 9, category: 'Aromatic', img: rosemary, description: 'Refreshing herb with a bright scent.' },
  { id: 11, name: 'Basil', price: 8, category: 'Aromatic', img: rosemary, description: 'Fragrant culinary herb loved in the kitchen.' },
  { id: 12, name: 'Scented Geranium', price: 13, category: 'Aromatic', img: lavender, description: 'Delicate leaves with a delightful fragrance.' },
  // Succulents & Cacti
  { id: 13, name: 'Aloe Vera', price: 16, category: 'Succulents & Cacti', img: aloeVera, description: 'A soothing succulent for sun and skin.' },
  { id: 14, name: 'Echeveria', price: 9, category: 'Succulents & Cacti', img: echeveria, description: 'A rosette-shaped, drought-tolerant succulent.' },
  { id: 15, name: 'Barrel Cactus', price: 14, category: 'Succulents & Cacti', img: barrelCactus, description: 'A round, low-maintenance desert cactus.' },
  { id: 16, name: 'Jade Plant', price: 12, category: 'Succulents & Cacti', img: echeveria, description: 'A lucky succulent with glossy green leaves.' },
  { id: 17, name: 'Zebra Haworthia', price: 11, category: 'Succulents & Cacti', img: aloeVera, description: 'A small striped succulent that loves sunlight.' },
  { id: 18, name: 'Prickly Pear', price: 15, category: 'Succulents & Cacti', img: barrelCactus, description: 'A colorful cactus with edible fruit.' },
];

const categories = ['Air Purifying', 'Aromatic', 'Succulents & Cacti'];

function Navbar({ cartCount }) {
  return (
    <header className="site-header">
      <div className="brand">
        <span className="logo">🌿</span>
        <div>
          <Link to="/" className="brand-name">Paradise Nursery</Link>
          <p className="tagline">Bring the outdoors in.</p>
        </div>
      </div>
      <nav className="navbar nav">
        <Link to="/">Home</Link>
        <Link to="/products">Plants</Link>
        <Link to="/cart" className="cart-link">
          <span className="cart-icon">🛒</span>
          <span className="cart-count cart-quantity">{cartCount}</span>
        </Link>
      </nav>
    </header>
  );
}

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);

  // Total number of items in the cart (sum of quantities)
  const cartQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Track which plants are already in the cart so we can disable their button
  const addedToCart = {};
  cartItems.forEach((item) => {
    addedToCart[item.name] = true;
  });

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div className="page">
      <Navbar cartCount={cartQuantity} />
      <main className="products-main">
        <h2 className="page-title">Our Plants</h2>
        {categories.map((category) => {
          const plantsInCategory = plantsArray.filter((p) => p.category === category);
          if (plantsInCategory.length === 0) return null;
          return (
            <section key={category} className="category">
              <h3 className="category-title">{category}</h3>
              <div className="plant-grid">
                {plantsInCategory.map((plant) => (
                  <div className="plant-card" key={plant.id}>
                    <img src={plant.img} alt={plant.name} className="plant-img" />
                    <div className="plant-info">
                      <h4 className="plant-name">{plant.name}</h4>
                      <p className="plant-desc">{plant.description}</p>
                      <p className="plant-price">${plant.price}</p>
                      <button
                        className="add-btn"
                        disabled={addedToCart[plant.name]}
                        onClick={() => handleAddToCart(plant)}
                      >
                        {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
