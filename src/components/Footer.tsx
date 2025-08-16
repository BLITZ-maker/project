import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-950 border-t border-emerald-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <img 
                src="/images/logo no bg.png" 
                alt="Nordtek Logo" 
                className="h-20 w-auto"
              />
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Empowering enterprises through intelligent, unified management solutions. 
              Transform your operations with our comprehensive ERP platform.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.linkedin.com/company/nordtek-finland/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-emerald-400 transition-colors p-2 hover:bg-gray-800 rounded-lg"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-emerald-400 transition-colors p-2 hover:bg-gray-800 rounded-lg"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-white font-semibold mb-4">Solutions</h3>
            <ul className="space-y-2">
              <li><Link to="/solutions" className="text-gray-400 hover:text-emerald-400 transition-colors">Sales Management</Link></li>
              <li><Link to="/solutions" className="text-gray-400 hover:text-emerald-400 transition-colors">Financial Control</Link></li>
              <li><Link to="/solutions" className="text-gray-400 hover:text-emerald-400 transition-colors">Logistics</Link></li>
              <li><Link to="/solutions" className="text-gray-400 hover:text-emerald-400 transition-colors">Construction</Link></li>
              <li><Link to="/solutions" className="text-gray-400 hover:text-emerald-400 transition-colors">AI Integration</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-gray-400">
                <Mail className="h-4 w-4" />
                <span>contact@nordtek.fi</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <Phone className="h-4 w-4" />
                <span>+358 44 915 0653</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <MapPin className="h-4 w-4" />
                <span>Kokkola, Finland</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-emerald-900/30 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Nordtek. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;