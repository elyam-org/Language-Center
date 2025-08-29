import Link from 'next/link';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">Moroccan Language Center</h3>
            <p className="text-gray-300 mb-4">
              Empowering students to master new languages and unlock global opportunities through expert instruction and innovative teaching methods.
            </p>
            <div className="flex space-x-2">
              {['🇺🇸', '🇫🇷', '🇪🇸', '🇩🇪'].map((flag, index) => (
                <span key={index} className="text-2xl">{flag}</span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'About', 'Courses', 'Blog', 'Contact'].map((link) => (
                <li key={link}>
                  <Link
                    href={link === 'Home' ? '/' : `/${link.toLowerCase()}`}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Languages */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Languages Offered</h3>
            <ul className="space-y-2">
              {['English', 'French', 'Spanish', 'German'].map((lang) => (
                <li key={lang} className="text-gray-300">{lang}</li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <MapPin size={16} />
                <span className="text-gray-300 text-sm">Avenue Hassan II, Casablanca</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={16} />
                <span className="text-gray-300 text-sm">+212-522-123-456</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={16} />
                <span className="text-gray-300 text-sm">info@languagecenter.ma</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock size={16} />
                <span className="text-gray-300 text-sm">Mon-Sat: 8AM-8PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2024 Moroccan Language Center. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}