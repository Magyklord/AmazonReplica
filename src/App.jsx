import { useState } from 'react';
import { Routes, Route } from 'react-router';
import Header from './components/Header.jsx';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Deals from './pages/Deals.jsx';
import Cart from './pages/Cart.jsx';
import Orders from './pages/Orders.jsx';
import Search from './pages/Search.jsx';
import Category from './pages/Category.jsx';




function App() {
  const[cartCount, setCartItems] = useState(0);
  const handleAddToCart = () => {
    setCartItems((prev) => prev + 1);
  };



  return (
    <div>
      <Header cartCount={cartCount} />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
        <Route path="/deals" element={<Deals />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/search" element={<Search onAddToCart={handleAddToCart} />} />
        <Route path="/fresh" element={<Category category="Fresh" onAddToCart={handleAddToCart} />} />
        <Route path="/mobiles" element={<Category category="Mobiles" onAddToCart={handleAddToCart} />} />
        <Route path="/electronics" element={<Category category="Electronics" onAddToCart={handleAddToCart} />} />


      <Route
        path="*"
        element={
          <main style={{ padding: '24px' }}>
            <h1>Page coming soon!</h1>
            <p>The page you are looking for does not exist.</p>
          </main>
        }
      />
      </Routes>
    </div>
  );
}

export default App;
