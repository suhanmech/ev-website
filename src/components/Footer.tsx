import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Phone, Mail, MapPin, MessageCircle, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/919876543210?text=Hi%20Avyukti%20Motorz%20Limited!%20I%20need%20help%20with%20EV%20solutions.', '_blank');
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-emerald-500 rounded-lg">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Avyukti Motorz Limited</h3>
                <p className="text-sm text-emerald-400">Manifest the Motion</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Transform your vehicle into an eco-friendly electric machine with our professional 
              conversion services and quality EV products.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <nav className="space-y-2">
              <Link to="/" className="block text-gray-300 hover:text-emerald-400 transition-colors text-sm">
                Home
              </Link>
              <Link to="/products" className="block text-gray-300 hover:text-emerald-400 transition-colors text-sm">
                EV Products
              </Link>
              <Link to="/services" className="block text-gray-300 hover:text-emerald-400 transition-colors text-sm">
                Conversion Services
              </Link>
              <Link to="/projects" className="block text-gray-300 hover:text-emerald-400 transition-colors text-sm">
                Our Projects
              </Link>
              <Link to="/blog" className="block text-gray-300 hover:text-emerald-400 transition-colors text-sm">
                Blog & Insights
              </Link>
              <Link to="/contact" className="block text-gray-300 hover:text-emerald-400 transition-colors text-sm">
                Contact Us
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Our Services</h4>
            <div className="space-y-2 text-sm text-gray-300">
              <p>• E-Shuttle Manufacturing</p>
              <p>• Golf Cart Solutions</p>
              <p>• Fork Lift & Stacker</p>
              <p>• EV Conversion Kits</p>
              <p>• Battery Pack Assembly</p>
              <p>• Technical Guidance</p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-emerald-400 mt-0.5" />
                <div className="text-sm text-gray-300">
                  <p>Sri Eshwar College of Engineering</p>
                  <p>Coimbatore, Tamil Nadu 641202</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-emerald-400" />
                <span className="text-sm text-gray-300">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-emerald-400" />
                <span className="text-sm text-gray-300">info@avyuktimotorz.com</span>
              </div>
              <button
                onClick={handleWhatsApp}
                className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors w-full justify-center"
              >
                <MessageCircle className="h-4 w-4" />
                <span className="text-sm font-medium">WhatsApp Us</span>
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col items-center space-y-4">
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-emerald-400 transition-colors">Warranty</a>
            </div>
            <p className="text-sm text-gray-400 text-center">
              © 2024 Avyukti Motorz Limited. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;