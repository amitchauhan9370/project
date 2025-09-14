import React from 'react';
import { Heart, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-teal-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-teal-800" />
              </div>
              <span className="text-xl font-bold">Healthcare</span>
            </div>
            <p className="text-teal-100 text-sm leading-relaxed">
              Providing quality healthcare services with compassion and excellence. Your health is our priority.
            </p>
            <div className="text-sm text-teal-200">
              <p>Copyright © 2024 BRIX Templates</p>
              <p>All Rights Reserved</p>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Product</h3>
            <ul className="space-y-2 text-teal-100">
              <li><a href="#" className="hover:text-white transition-colors duration-200">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Case studies</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Reviews</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Updates</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-2 text-teal-100">
              <li><a href="#" className="hover:text-white transition-colors duration-200">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Contact us</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Culture</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Blog</a></li>
            </ul>
          </div>

          {/* Support & Social */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Support</h3>
            <ul className="space-y-2 text-teal-100 mb-6">
              <li><a href="#" className="hover:text-white transition-colors duration-200">Getting started</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Help center</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Server status</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Report a bug</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Chat support</a></li>
            </ul>
            
            <h4 className="font-semibold mb-3">Follow us</h4>
            <div className="flex space-x-3">
              <a href="#" className="p-2 bg-teal-700 rounded-md hover:bg-teal-600 transition-colors duration-200">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-teal-700 rounded-md hover:bg-teal-600 transition-colors duration-200">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-teal-700 rounded-md hover:bg-teal-600 transition-colors duration-200">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-teal-700 rounded-md hover:bg-teal-600 transition-colors duration-200">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-teal-700 rounded-md hover:bg-teal-600 transition-colors duration-200">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;