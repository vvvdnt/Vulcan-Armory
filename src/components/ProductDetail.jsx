import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const API_URL = "https://gist.githubusercontent.com/vvvdnt/779de4de1701207d8cff5bc8692fa6f9/raw/d4bb33575b160de78d62b5445eb9b735e506aa30/vulcan-api.json";

function ProductDetail({ onAddToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    fetch(API_URL)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Asset retrieval failed (Status: ${res.status})`);
        }
        return res.json();
      })
      .then((data) => {
        if (!isMounted) return;
        
        const item = data.products.find(p => p.id === Number(id));
        if (!item) throw new Error("Asset dossier not found in database.");

        const normalizedProduct = {
          id: item.id,
          title: item.title,
          price: item.price,
          category: item.category,
          description: item.description,
          rating: item.rating,
          stock: item.stock,
          brand: item.brand,
          image: item.thumbnail,
          images: item.images || [item.thumbnail],
        };
        setProduct(normalizedProduct);
        setSelectedImage(normalizedProduct.image);
        setLoading(false);
      })
      .catch((err) => {
        if (!isMounted) return;
        setError(err.message || 'Unable to load product details.');
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return <div className="status-message">LOADING ASSET DOSSIER...</div>;
  }

  if (error) {
    return (
      <div className="status-message error">
        <p>ERROR: {error}</p>
        <Link to="/" className="back-link">← RETURN TO ARMORY</Link>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="product-detail-container">
      <Link to="/" className="back-link">← BACK TO ARMORY REQUISITIONS</Link>

      <div className="product-detail-grid">
        <div className="detail-gallery">
          <div className="detail-main-image-box">
            <img src={product.image} alt={product.title} className="detail-main-image" />
          </div>
        </div>

        <div className="detail-specs">
          <span className="product-category">
            {product.category?.toUpperCase()} {product.brand ? `// ${product.brand.toUpperCase()}` : ''}
          </span>
          <h2 className="detail-title">{product.title?.toUpperCase()}</h2>

          <div className="detail-meta">
            <span>RATING: {product.rating} / 5.0</span>
            <span>STOCK: {product.stock} UNITS</span>
          </div>

          <p className="detail-price">
            {product.price.toLocaleString('en-IN', {
              style: 'currency',
              currency: 'INR',
            })}
          </p>

          <p className="detail-description">{product.description}</p>

          <button className="add-to-cart-btn detail-add-btn" onClick={() => onAddToCart(product)}>
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;