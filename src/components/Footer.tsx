import { Link } from 'react-router-dom';
import { useCMS } from '../context/CMSContext';

export default function Footer() {
  const { data } = useCMS();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">✈️ {data.companyInfo.name}</h3>
            <p className="text-gray-400 text-sm">
              {data.companyInfo.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/destinations" className="text-gray-400 hover:text-white transition-colors">
                  Destinations
                </Link>
              </li>
              <li>
                <Link to="/tours" className="text-gray-400 hover:text-white transition-colors">
                  Tours
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Flight Booking</li>
              <li>Hotel Reservations</li>
              <li>Tour Packages</li>
              <li>Travel Insurance</li>
              <li>Visa Assistance</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>📧 {data.companyInfo.email}</li>
              <li>📞 {data.companyInfo.phone}</li>
              <li>📍 {data.companyInfo.address}</li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {currentYear} {data.companyInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

