import React from 'react';
import { useToast } from '../context/ToastContext';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const { showToast } = useToast();

  const handleLinkClick = (text: string) => {
    showToast(`Redirecting to ${text}...`, 'info');
  };

  return (
    <footer className="bg-[#131921] text-white py-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-sm">
          <div>
            <h3 className="font-bold mb-2 text-base">Get to Know Us</h3>
            <ul className="space-y-1 text-gray-300">
              <li className="hover:underline cursor-pointer" onClick={() => handleLinkClick('Careers')}>Careers</li>
              <li className="hover:underline cursor-pointer" onClick={() => handleLinkClick('Blog')}>Blog</li>
              <li className="hover:underline cursor-pointer" onClick={() => handleLinkClick('About ZamaZone')}>About ZamaZone</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2 text-base">Make Money with Us</h3>
            <ul className="space-y-1 text-gray-300">
              <li className="hover:underline cursor-pointer" onClick={() => handleLinkClick('Sell products')}>Sell products</li>
              <li className="hover:underline cursor-pointer" onClick={() => handleLinkClick('Affiliate Program')}>Become an Affiliate</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2 text-base">Contact Us</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-orange-400 mt-1 flex-shrink-0" />
                <span>Bole Road, Friendship Building,<br/>Addis Ababa, Ethiopia</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-orange-400 flex-shrink-0" />
                <span>+251 911 234 567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-orange-400 flex-shrink-0" />
                <span>support@zamazone.et</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2 text-base">Let Us Help You</h3>
            <ul className="space-y-1 text-gray-300">
              <li className="hover:underline cursor-pointer" onClick={() => handleLinkClick('Orders')}>Your Orders</li>
              <li className="hover:underline cursor-pointer" onClick={() => handleLinkClick('Shipping Rates')}>Shipping Rates</li>
              <li className="hover:underline cursor-pointer" onClick={() => handleLinkClick('Help')}>Help</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-xs text-gray-400">© 2024 ZamaZone. All rights reserved.</p>
        </div>
    </footer>
  );
};

export default Footer;