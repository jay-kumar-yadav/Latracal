import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LogOut, User, Home, Film, Menu, X } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold flex items-center">
            <Film className="mr-2" /> MovieHub
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6 items-center">
            <Link to="/" className="flex items-center hover:text-blue-400 transition">
              <Home className="mr-1" size={18} /> Home
            </Link>
            <Link to="/movies" className="flex items-center hover:text-blue-400 transition">
              <Film className="mr-1" size={18} /> Movies
            </Link>
            
            {user ? (
              <div className="flex items-center space-x-4">
                <Link to="/profile" className="flex items-center hover:text-blue-400 transition">
                  <User className="mr-1" size={18} /> Profile
                </Link>
                <button 
                  onClick={handleLogout}
                  className="flex items-center hover:text-red-400 transition"
                >
                  <LogOut className="mr-1" size={18} /> Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="hover:text-blue-400 transition">
                Login
              </Link>
            )}
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-white focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation Menu */}
        <div className={`md:hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className="pb-4 space-y-3">
            <Link 
              to="/" 
              className="block py-2 px-4 hover:bg-gray-800 rounded flex items-center"
              onClick={closeMenu}
            >
              <Home className="mr-2" size={18} /> Home
            </Link>
            <Link 
              to="/movies" 
              className="block py-2 px-4 hover:bg-gray-800 rounded flex items-center"
              onClick={closeMenu}
            >
              <Film className="mr-2" size={18} /> Movies
            </Link>
            
            {user ? (
              <>
                <Link 
                  to="/profile" 
                  className="block py-2 px-4 hover:bg-gray-800 rounded flex items-center"
                  onClick={closeMenu}
                >
                  <User className="mr-2" size={18} /> Profile
                </Link>
                <button 
                  onClick={handleLogout}
                  className="w-full text-left py-2 px-4 hover:bg-gray-800 rounded flex items-center"
                >
                  <LogOut className="mr-2" size={18} /> Logout
                </button>
              </>
            ) : (
              <Link 
                to="/login" 
                className="block py-2 px-4 hover:bg-gray-800 rounded"
                onClick={closeMenu}
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;