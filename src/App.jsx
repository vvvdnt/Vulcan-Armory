import { useState } from 'react';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import SearchBar from './components/SearchBar';
import Footer from './components/Footer';
import { products } from './data/products'; // Added so App can handle the raw data
import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Extract unique categories automatically from your data for the buttons
  const categories = [...new Set(products.map(item => item.category))];

  // Filter the products based on what is typed and which category is clicked
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const onAddToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

  const onUpdateQuantity = (productId, newQty) => {
    if (newQty < 1) {
      onRemoveItem(productId);
      return;
    }
    setCart((prevCart) => 
      prevCart.map((item) => 
        item.id === productId ? { ...item, qty: newQty } : item
      )
    );
  };

  const onRemoveItem = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="app-container">
      <Header cartCount={totalItems} />
      <main className="main-content">
        <Cart 
          cart={cart} 
          onUpdateQuantity={onUpdateQuantity} 
          onRemoveItem={onRemoveItem} 
        />
        <h2>Armory Requisitions</h2>
        
        {/* NEW: Search Bar Component Placed Here */}
        <SearchBar 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          categories={categories}
        />

        {/* Updated to pass the filtered list instead of all products */}
        <ProductGrid 
          products={filteredProducts} 
          onAddToCart={onAddToCart} 
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;