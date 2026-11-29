export default function Cart({ cart, onUpdateQuantity, onRemoveItem }) {
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  
  const formattedTotal = total.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR'
  });

  // Custom Feature: Dynamic Progress Bar Logic
  const PRIORITY_THRESHOLD = 10000;
  const progressPercentage = Math.min((total / PRIORITY_THRESHOLD) * 100, 100);
  const amountRemaining = PRIORITY_THRESHOLD - total;
  
  const formattedRemaining = amountRemaining.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR'
  });

  if (cart.length === 0) {
    return (
      <div className="cart-panel">
        <h2>ARMORY REQUISITIONS (CART)</h2>
        <p>YOUR CART IS EMPTY.</p>
      </div>
    );
  }

  return (
    <div className="cart-panel">
      <h2>ARMORY REQUISITIONS (CART)</h2>
      
      {/* The Dynamic Progress Bar */}
      <div className="progress-section">
        <div className="progress-text">
          {total >= PRIORITY_THRESHOLD 
            ? "✓ FREE PRIORITY ROUTING UNLOCKED" 
            : `${formattedRemaining} UNTIL FREE PRIORITY ROUTING`}
        </div>
        <div className="progress-bar-container">
          <div 
            className="progress-bar-fill" 
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      <div className="cart-items">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-info">
              <h4>{item.title}</h4>
              <p>{(item.price * item.qty).toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</p>
            </div>
            <div className="cart-item-controls">
              <button onClick={() => onUpdateQuantity(item.id, item.qty - 1)}>-</button>
              <span className="item-qty">{item.qty}</span>
              <button onClick={() => onUpdateQuantity(item.id, item.qty + 1)}>+</button>
              <button className="remove-button" onClick={() => onRemoveItem(item.id)}>
                REMOVE
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-total">
        <h3>TOTAL: {formattedTotal}</h3>
      </div>
    </div>
  );
}