import { Link } from 'react-router-dom';

function ProductCard({ product, onAddToCart }) {
  const handleAddClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart(product);
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="product-card-link"
      style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
    >
      <div className="product-card">
        {product.onSale && <span className="sale-badge">PRIORITY ACQUISITION</span>}
        <div className="product-image-wrapper">
          <img
            src={product.image || product.thumbnail}
            alt={product.title}
            className="product-image"
          />
        </div>
        <div className="product-info">
          <span className="product-category">{product.category?.toUpperCase()}</span>
          <h3 className="product-title">{product.title?.toUpperCase()}</h3>
          <p className="product-price">
            {product.price.toLocaleString('en-IN', {
              style: 'currency',
              currency: 'INR',
            })}
          </p>
          <button className="add-to-cart-btn" onClick={handleAddClick}>
            ADD TO CART
          </button>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;