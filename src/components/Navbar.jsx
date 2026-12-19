import { NavLink } from 'react-router';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" end className="navbar-link navbar-all">
        ☰ All
      </NavLink>
      <NavLink to="/fresh" className="navbar-link">
        Fresh
      </NavLink>
      <NavLink to="/deals" className="navbar-link">
        Today's Deals
      </NavLink>
      <NavLink to="/mobiles" className="navbar-link">
        Mobiles
      </NavLink>
      <NavLink to="/electronics" className="navbar-link">
        Electronics
      </NavLink>
      <NavLink to="/prime" className="navbar-link">
        Prime
      </NavLink>
      <NavLink to="/customer-service" className="navbar-link">
        Customer Service
      </NavLink>
    </nav>
  );
}

export default Navbar;
