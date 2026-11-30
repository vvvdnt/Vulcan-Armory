import { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import Cart from './components/Cart';
import SearchBar from './components/SearchBar';
import ProductGrid from './components/ProductGrid';
import ProductDetail from './components/ProductDetail';
import './App.css';

const API_URL = "https://gist.githubusercontent.com/vvvdnt/779de4de1701207d8cff5bc8692fa6f9/raw/d4bb33575b160de78d62b5445eb9b735e506aa30/vulcan-api.json";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to fetch catalog (Status: ${res.status})`);
        }
        return res.json();
      })
      .then((data) => {
        const formatted = data.products.map((item) => ({
          id: item.id,
          title: item.title,
          price: item.price,
          category: item.category,
          image: item.thumbnail,
          onSale: item.rating >= 4.8,
        }));
        setProducts(formatted);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Failed to load products.');
        setLoading(false);
      });
  }, []);

  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => String(item.id) === String(product.id));
      if (existing) {
        return prevCart.map((item) =>
          String(item.id) === String(product.id) ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prevCart, { id: product.id, title: product.title, price: product.price, qty: 1 }];
    });
  };

  // Dynamically extracts the ID whether Cart passes the raw number or the whole object
  const handleUpdateQty = (target, delta) => {
    const targetId = (target && typeof target === 'object') ? target.id : target;
    setCart((prevCart) =>
      prevCart
        .map((item) => (String(item.id) === String(targetId) ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  // Same dynamic extraction for the removal function
  const handleRemoveItem = (target) => {
    const targetId = (target && typeof target === 'object') ? target.id : target;
    setCart((prevCart) => prevCart.filter((item) => String(item.id) !== String(targetId)));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const categories = [...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'ALL' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app-container">
      <Header cartCount={totalItems} />

      <Cart
        cart={cart}
        onUpdateQty={handleUpdateQty}
        updateQty={handleUpdateQty}
        
        onIncrease={(target) => handleUpdateQty(target, 1)}
        increaseQty={(target) => handleUpdateQty(target, 1)}
        addQty={(target) => handleUpdateQty(target, 1)}
        
        onDecrease={(target) => handleUpdateQty(target, -1)}
        decreaseQty={(target) => handleUpdateQty(target, -1)}
        subQty={(target) => handleUpdateQty(target, -1)}
        
        onRemove={handleRemoveItem}
        onRemoveItem={handleRemoveItem}
        removeItem={handleRemoveItem}
      />

      <Routes>
        <Route
          path="/"
          element={
            <main className="catalog-section">
              <h2 className="section-title">ARMORY REQUISITIONS</h2>

              <SearchBar
                search={search}
                setSearch={setSearch}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                categories={categories}
              />

              {loading && <div className="status-message">LOADING PRODUCTS...</div>}

              {error && (
                <div className="status-message error">
                  ERROR: {error}
                </div>
              )}

              {!loading && !error && (
                filteredProducts.length > 0 ? (
                  <ProductGrid products={filteredProducts} onAddToCart={handleAddToCart} />
                ) : (
                  <div className="status-message">NO PRODUCTS FOUND.</div>
                )
              )}
            </main>
          }
        />

        <Route
          path="/product/:id"
          element={<ProductDetail onAddToCart={handleAddToCart} />}
        />

        <Route
          path="*"
          element={
            <div className="status-message not-found-box">
              <h2>404 // ROUTE NOT FOUND</h2>
              <p>THE REQUESTED ASSET COORDINATE DOES NOT EXIST.</p>
              <Link to="/" className="back-link">← RETURN TO ARMORY</Link>
            </div>
          }
        />
      </Routes>
    </div>
  );
}

export default App;