import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <h2>Armory Requisitions</h2>
        <ProductGrid />
      </main>
      <Footer />
    </div>
  );
}

export default App;