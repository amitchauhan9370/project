import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-blue-600 rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Healthcare</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`${
                isActive('/') ? 'text-teal-600 font-medium' : 'text-gray-600 hover:text-teal-600'
              } transition-colors duration-200`}
            >
              Home
            </Link>
            <Link
              to="/services"
              className={`${
                isActive('/services') ? 'text-teal-600 font-medium' : 'text-gray-600 hover:text-teal-600'
              } transition-colors duration-200`}
            >
              Service
            </Link>
            <Link
              to="/contact"
              className={`${
                isActive('/contact') ? 'text-teal-600 font-medium' : 'text-gray-600 hover:text-teal-600'
              } transition-colors duration-200`}
            >
              Contact Us
            </Link>
            <Link
              to="/help"
              className={`${
                isActive('/help') ? 'text-teal-600 font-medium' : 'text-gray-600 hover:text-teal-600'
              } transition-colors duration-200`}
            >
              Help
            </Link>
            <Link
              to="/blogs"
              className={`${
                isActive('/blogs') ? 'text-teal-600 font-medium' : 'text-gray-600 hover:text-teal-600'
              } transition-colors duration-200`}
            >
              Blogs
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/signup"
              className="text-teal-600 hover:text-teal-700 font-medium transition-colors duration-200"
            >
              Sign Up
            </Link>
            <Link
              to="/login"
              className="bg-teal-600 text-white px-4 py-2 rounded-md hover:bg-teal-700 transition-colors duration-200"
            >
              Log In
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-teal-600 hover:bg-gray-50"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-4">
              <Link
                to="/"
                className={`${
                  isActive('/') ? 'text-teal-600 font-medium' : 'text-gray-600'
                } px-3 py-2 rounded-md hover:bg-gray-50 transition-colors duration-200`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/services"
                className={`${
                  isActive('/services') ? 'text-teal-600 font-medium' : 'text-gray-600'
                } px-3 py-2 rounded-md hover:bg-gray-50 transition-colors duration-200`}
                onClick={() => setIsMenuOpen(false)}
              >
                Service
              </Link>
              <Link
                to="/contact"
                className={`${
                  isActive('/contact') ? 'text-teal-600 font-medium' : 'text-gray-600'
                } px-3 py-2 rounded-md hover:bg-gray-50 transition-colors duration-200`}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact Us
              </Link>
              <Link
                to="/help"
                className={`${
                  isActive('/help') ? 'text-teal-600 font-medium' : 'text-gray-600'
                } px-3 py-2 rounded-md hover:bg-gray-50 transition-colors duration-200`}
                onClick={() => setIsMenuOpen(false)}
              >
                Help
              </Link>
              <Link
                to="/blogs"
                className={`${
                  isActive('/blogs') ? 'text-teal-600 font-medium' : 'text-gray-600'
                } px-3 py-2 rounded-md hover:bg-gray-50 transition-colors duration-200`}
                onClick={() => setIsMenuOpen(false)}
              >
                Blogs
              </Link>
              <div className="flex flex-col space-y-2 pt-4 border-t border-gray-100">
                <Link
                  to="/signup"
                  className="text-teal-600 px-3 py-2 rounded-md hover:bg-teal-50 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sign Up
                </Link>
                <Link
                  to="/login"
                  className="bg-teal-600 text-white px-3 py-2 rounded-md hover:bg-teal-700 transition-colors duration-200 text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Log In
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;