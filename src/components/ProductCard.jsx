export default function ProductCard({ product, onAddToCart }) {
  const formattedPrice = product.price.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR'
  });

  return (
    <div className="product-card">
      {product.onSale && <span className="sale-badge">PRIORITY ACQUISITION</span>}
      <div className="image-container">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="product-info">
        <span className="category">{product.category}</span>
        <h3>{product.title}</h3>
        <p className="price">{formattedPrice}</p>
        <button 
          className="add-to-cart-button" 
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}