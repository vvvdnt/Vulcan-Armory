export default function Header({ cartCount }) {
  return (
    <header>
      <h1>Vulcan Armory</h1>
      <span>CART [{cartCount}]</span>
    </header>
  );
}