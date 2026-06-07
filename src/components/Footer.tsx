import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Youtube } from 'lucide-react';
import { LOCATIONS } from '../lib/types';

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'Shop', path: '/shop' },
  { name: 'Laptops', path: '/shop?category=laptops' },
  { name: 'iPhones', path: '/shop?category=iphones' },
  { name: 'Repairs', path: '/repairs' },
  { name: 'Contact', path: '/contact' },
];

const serviceLinks = [
  'Laptop Repair',
  'Phone Repair',
  'Hardware Upgrade',
  'Software Installation',
  'Data Recovery',
  'Screen Replacement',
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center text-white font-bold text-lg">
                S
              </div>
              <div>
                <div className="font-bold text-white text-sm">STARGET</div>
                <div className="text-[10px] text-primary-400 font-medium">COMPUTERS & ACCESSORIES</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">
              Ghana's trusted marketplace for computers and accessories.
              Sell | Buy | Swap | Repair
            </p>
            <div className="flex gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-primary-600 flex items-center justify-center transition-colors">
                <Facebook size={16} />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-primary-600 flex items-center justify-center transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.43v-7.15a8.16 8.16 0 005.58 2.2V11.2a4.85 4.85 0 01-0-.51z"/></svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-primary-600 flex items-center justify-center transition-colors">
                <Youtube size={16} />
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-primary-600 flex items-center justify-center transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm hover:text-primary-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map(service => (
                <li key={service}>
                  <Link to="/repairs" className="text-sm hover:text-primary-400 transition-colors">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <Phone size={14} className="mt-0.5 shrink-0 text-primary-400" />
                <a href="tel:0557610988" className="hover:text-primary-400 transition-colors">0557610988</a>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <Mail size={14} className="mt-0.5 shrink-0 text-primary-400" />
                <a href="mailto:info@stargetgh.com" className="hover:text-primary-400 transition-colors">info@stargetgh.com</a>
              </li>
              {LOCATIONS.map(loc => (
                <li key={loc} className="flex items-start gap-2 text-sm">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-primary-400" />
                  <span>{loc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Starget Computers & Accessories. All rights reserved.
          </p>
          <p className="text-xs text-gray-500">
            Sell | Buy | Swap | Repair
          </p>
        </div>
      </div>
    </footer>
  );
}
