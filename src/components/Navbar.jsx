import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <div>
        <NavLink to="/" className="nav-link">
          Home
        </NavLink>
        <NavLink to="personnel" className="nav-link">
          Personnel
        </NavLink>
        <NavLink to="contact" className="nav-link">
          Contact
        </NavLink>
        <NavLink to="paths" className="nav-link">
          Path
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
