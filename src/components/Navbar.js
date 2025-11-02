import { Link } from "react-router-dom";
import "../css/Navbar.css";
import logo from "../assets/logo.png";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="Logo" className="logo" />
        <span className="brand-name">Winlion Hospital</span>
      </div>

      <ul className="navbar-menu">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/doctors">Doctors</Link></li>
        <li><Link to="/treatments">Our Treatments</Link></li>
        <li><Link to="/packages">Packages</Link></li>
        <li><Link to="/accommodation">Accommodation</Link></li>
        <li><Link to="/locations">Other Locations</Link></li>
        <li><Link to="/contact">Contact Us</Link></li>
        <li>
          <div id="google_translate_element"></div>
        </li>

        <li>
          <Link to="/booking">
            <button className="book-now">BOOK NOW</button>
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
