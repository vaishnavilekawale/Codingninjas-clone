import { Link, NavLink } from "react-router-dom";
import { useState } from 'react';
import { Menu, X, Code2 } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo Section */}
        <Link to="/" className="flex items-center space-x-2 text-2xl font-extrabold text-gray-800">
          <Code2 size={32} className="text-orange-600" />
          <span>CodingNinjas</span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-8">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `font-medium text-lg relative group transition-colors duration-300 ${
                isActive ? "text-orange-600" : "text-gray-700 hover:text-orange-600"
              }`
            }
          >
            Home
            <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-orange-600 transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
              isMenuOpen ? "scale-x-100" : ""
            }`}></span>
          </NavLink>
          <NavLink
            to="/courses"
            className={({ isActive }) =>
              `font-medium text-lg relative group transition-colors duration-300 ${
                isActive ? "text-orange-600" : "text-gray-700 hover:text-orange-600"
              }`
            }
          >
            Courses
            <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-orange-600 transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
              isMenuOpen ? "scale-x-100" : ""
            }`}></span>
          </NavLink>
          <NavLink
            to="/blogs"
            className={({ isActive }) =>
              `font-medium text-lg relative group transition-colors duration-300 ${
                isActive ? "text-orange-600" : "text-gray-700 hover:text-orange-600"
              }`
            }
          >
            Blogs
            <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-orange-600 transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
              isMenuOpen ? "scale-x-100" : ""
            }`}></span>
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `font-medium text-lg relative group transition-colors duration-300 ${
                isActive ? "text-orange-600" : "text-gray-700 hover:text-orange-600"
              }`
            }
          >
            About
            <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-orange-600 transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
              isMenuOpen ? "scale-x-100" : ""
            }`}></span>
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `font-medium text-lg relative group transition-colors duration-300 ${
                isActive ? "text-orange-600" : "text-gray-700 hover:text-orange-600"
              }`
            }
          >
            Contact
            <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-orange-600 transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
              isMenuOpen ? "scale-x-100" : ""
            }`}></span>
          </NavLink>
          <Link to="/login">
            <button className="bg-orange-600 text-white font-semibold py-2 px-6 rounded-full hover:bg-orange-700 transition-colors duration-300 transform hover:scale-105">
              Login
            </button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="lg:hidden">
          <button onClick={toggleMenu}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white shadow-lg px-6 py-4 absolute w-full top-full left-0 transition-all duration-300">
          <ul className="flex flex-col space-y-4">
            <li>
              <NavLink to="/" onClick={toggleMenu} className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">Home</NavLink>
            </li>
            <li>
              <NavLink to="/courses" onClick={toggleMenu} className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">Courses</NavLink>
            </li>
            <li>
              <NavLink to="/blogs" onClick={toggleMenu} className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">Blogs</NavLink>
            </li>
            <li>
              <NavLink to="/about" onClick={toggleMenu} className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">About</NavLink>
            </li>
            <li>
              <NavLink to="/contact" onClick={toggleMenu} className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">Contact</NavLink>
            </li>
            <li className="mt-4">
              <Link to="/login" onClick={toggleMenu}>
                <button className="w-full bg-orange-600 text-white font-semibold py-2 rounded-lg hover:bg-orange-700 transition-colors duration-300">
                  Login
                </button>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;