import React, { useState } from "react";
import {
  Menu,
  X,
  Phone,
  Mail,
  Home,
  Wrench,
  Users,
  MessageCircle,
  FileText,
  Calendar,
} from "lucide-react";
import { Link } from "react-router-dom";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { to: "/", label: "Home", icon: <Home className="w-4 h-4" /> },
    { to: "/services", label: "Services", icon: <Wrench className="w-4 h-4" /> },
    { to: "/about", label: "About", icon: <Users className="w-4 h-4" /> },
    { to: "/contact", label: "Contact", icon: <MessageCircle className="w-4 h-4" /> },
    { to: "/blog", label: "Blog", icon: <FileText className="w-4 h-4" /> },
    { to: "/booking", label: "Book Service", icon: <Calendar className="w-4 h-4" /> },
  ];

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      {/* Top contact bar */}
      <div className="bg-[#568F87] text-white py-2 px-4">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <span>info@techfixpro.com</span>
            </div>
          </div>
          <div className="hidden md:block">
            <span>Mon-Fri: 8AM-8PM | Sat-Sun: 9AM-6PM</span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT75LGPzoroLWfdMp0GPemrBF9v4ORQ7mOFeGX8qin9X0aYbXxBxicXbMHQrVMMZqCzfIk&usqp=CAU"
            style={{ height: "60px" }}
            alt="Logo"
          />
          <div className="text-2xl font-bold text-[#001BB7]">TechFix Pro</div>

          {/* Desktop menu */}
          <div className="hidden lg:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg text-gray-700 hover:text-[#0046FF] hover:bg-gray-50 transition-all"
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          <div className="hidden lg:block">
            <Link
              to="/booking"
              className="bg-[#FF8040] text-white px-6 py-2 rounded-lg hover:bg-[#e6723a] transition-colors shadow-md"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
                
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 py-4 border-t">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center space-x-2 px-3 py-2 rounded-lg text-gray-700 hover:text-[#0046FF] hover:bg-gray-50 transition-all"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              ))}
              <Link
                to="/booking"
                onClick={() => setIsMenuOpen(false)}
                className="bg-[#FF8040] text-white px-6 py-2 rounded-lg hover:bg-[#e6723a] transition-colors w-fit"
              >
                Get Quote
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;