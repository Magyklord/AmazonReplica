import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import './Header.css';

function Header({ cartCount = 0 }) {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (trimmed) {
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/search');
    }
  };

  return (
    <header className="header">
      {/* Logo */}
      <Link to="/" className="header-logo">
        <span className="logo-text">amazon</span>
        <span className="logo-dot">.in</span>
      </Link>

      {/* Search Bar */}
      <form className="header-search" onSubmit={handleSearch}>
        <input
          type="text"
          className="header-search-input"
          placeholder="Search Amazon.in"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit" className="header-search-btn" aria-label="Search">
          🔍
        </button>
      </form>

      {/* Right Navigation Links */}
      <nav className="header-nav">
        <Link to="/account" className="header-option">
          <span className="option-line-one">Hello, sign in</span>
          <span className="option-line-two">Account &amp; Lists</span>
        </Link>

        <Link to="/orders" className="header-option">
          <span className="option-line-one">Returns</span>
          <span className="option-line-two">&amp; Orders</span>
        </Link>

        <Link to="/cart" className="header-cart">
          <span className="cart-icon">🛒</span>
          <span className="cart-count">{cartCount}</span>
          <span className="option-line-two">Cart</span>
        </Link>
      </nav>
    </header>
  );
}

export default Header;
