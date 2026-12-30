import { useSelector, useDispatch } from 'react-redux';
import { plants, categories } from './plants.js';
import { addToCart, selectCartItems } from './CartSlice.jsx';
import Header from './Header.jsx';

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const inCart = new Set(cartItems.map((i) => i.id));

  return (
    <div className="page">
      <Header />
      <main className="products-main">
        <h2 className="page-title">Our Plants</h2>
        {categories.map((cat) => {
          const list = plants.filter((p) => p.category === cat);
          if (list.length === 0) return null;
          return (
            <section key={cat} className="category">
              <h3 className="category-title">{cat}</h3>
              <div className="plant-grid">
                {list.map((plant) => (
                  <div className="plant-card" key={plant.id}>
                    <img src={plant.img} alt={plant.name} className="plant-img" />
                    <div className="plant-info">
                      <h4 className="plant-name">{plant.name}</h4>
                      <p className="plant-desc">{plant.description}</p>
                      <p className="plant-price">${plant.price}</p>
                      <button
                        className="add-btn"
                        disabled={inCart.has(plant.id)}
                        onClick={() => dispatch(addToCart(plant))}
                      >
                        {inCart.has(plant.id) ? 'Added to Cart' : 'Add to Cart'}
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
