import { Link } from 'react-router-dom';

function Header({ cartCount }) {
  return (
    <header className="header">
      <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
        <h1>VULCAN ARMORY</h1>
      </Link>
      <div className="cart-badge">CART [{cartCount}]</div>
    </header>
  );
}

export default Header;