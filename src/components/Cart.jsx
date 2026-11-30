function Cart({ cart, updateQty, removeItem }) {
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const threshold = 10000;
  const remaining = threshold - total;

  if (cart.length === 0) {
    return (
      <div className="cart-container">
        <h2 className="section-title">ARMORY REQUISITIONS (CART)</h2>
        <p className="status-message empty-cart">YOUR CART IS EMPTY.</p>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2 className="section-title">ARMORY REQUISITIONS (CART)</h2>
      
      <p className="shipping-notice" style={{ textAlign: 'center', color: '#a3a3a3', letterSpacing: '0.15em', fontSize: '0.75rem', marginBottom: '1.5rem' }}>
        {remaining > 0 
          ? `${remaining.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })} UNTIL FREE PRIORITY ROUTING` 
          : 'FREE PRIORITY ROUTING UNLOCKED'}
      </p>
      
      <hr style={{ borderColor: '#333', marginBottom: '2rem' }} />

      <div className="cart-items-wrapper">
        {cart.map((item) => (
          <div 
            key={item.id} 
            className="cart-item" 
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1a1a1a', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}
          >
            <div className="cart-item-info">
              <h3 style={{ fontSize: '0.9rem', letterSpacing: '0.1em', margin: '0 0 0.5rem 0' }}>
                {item.title?.toUpperCase()}
              </h3>
              <p style={{ color: '#a3a3a3', margin: 0, fontSize: '0.9rem' }}>
                {item.price.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}
              </p>
            </div>

            <div className="cart-item-controls" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <button 
                onClick={() => updateQty(item.id, -1)}
                style={{ background: 'transparent', border: '1px solid #333', color: '#e5e5e5', padding: '0.4rem 0.8rem', cursor: 'pointer' }}
              >
                -
              </button>
              
              <span style={{ minWidth: '20px', textAlign: 'center' }}>{item.qty}</span>
              
              <button 
                onClick={() => updateQty(item.id, 1)}
                style={{ background: 'transparent', border: '1px solid #333', color: '#e5e5e5', padding: '0.4rem 0.8rem', cursor: 'pointer' }}
              >
                +
              </button>

              <button 
                onClick={() => removeItem(item.id)}
                style={{ background: 'transparent', border: '1px solid #333', color: '#e5e5e5', padding: '0.4rem 1rem', cursor: 'pointer', letterSpacing: '0.1em', fontSize: '0.75rem', marginLeft: '1rem', width: 'auto', whiteSpace: 'nowrap' }}
              >
                REMOVE
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary" style={{ textAlign: 'right', marginTop: '2rem' }}>
        <h3 style={{ letterSpacing: '0.15em', fontSize: '1.1rem' }}>
          TOTAL: {total.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}
        </h3>
      </div>
    </div>
  );
}

export default Cart;