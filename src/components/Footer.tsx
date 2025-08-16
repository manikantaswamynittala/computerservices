import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Phone, Mail, MapPin, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-6 text-[#FF8040]">TechFix Pro</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Professional computer repair services with 15+ years of experience. 
              We fix it right the first time, guaranteed.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-6 h-6 text-gray-300 hover:text-[#0046FF] cursor-pointer transition-colors" />
              <Twitter className="w-6 h-6 text-gray-300 hover:text-[#0046FF] cursor-pointer transition-colors" />
              <Instagram className="w-6 h-6 text-gray-300 hover:text-[#FF8040] cursor-pointer transition-colors" />
              <Linkedin className="w-6 h-6 text-gray-300 hover:text-[#0046FF] cursor-pointer transition-colors" />
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6 text-[#FF8040]">Services</h4>
            <ul className="space-y-3 text-gray-300">
              <li><a href="#" className="hover:text-[#FF8040] transition-colors">Laptop Repair</a></li>
              <li><a href="#" className="hover:text-[#FF8040] transition-colors">Desktop Repair</a></li>
              <li><a href="#" className="hover:text-[#FF8040] transition-colors">Data Recovery</a></li>
              <li><a href="#" className="hover:text-[#FF8040] transition-colors">Virus Removal</a></li>
              <li><a href="#" className="hover:text-[#FF8040] transition-colors">Network Setup</a></li>
              <li><a href="#" className="hover:text-[#FF8040] transition-colors">System Maintenance</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6 text-[#FF8040]">Quick Links</h4>
            <ul className="space-y-3 text-gray-300">
              <li><a href="#" className="hover:text-[#FF8040] transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-[#FF8040] transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-[#FF8040] transition-colors">Services</a></li>
              <li><a href="#" className="hover:text-[#FF8040] transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-[#FF8040] transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-[#FF8040] transition-colors">Book Service</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6 text-[#FF8040]">Contact Info</h4>
            <div className="space-y-4 text-gray-300">
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-[#FF8040]" />
                <div>
                  <p>+1 (555) 123-4567</p>
                  <p>+1 (555) 987-6543</p>
                </div>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-[#FF8040]" />
                <div>
                  <p>info@techfixpro.com</p>
                  <p>support@techfixpro.com</p>
                </div>
              </div>
              <div className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-[#FF8040] mt-1" />
                <div>
                  <p>123 Tech Street</p>
                  <p>Digital City, DC 12345</p>
                </div>
              </div>
              <div className="flex items-start">
                <Clock className="w-5 h-5 mr-3 text-[#FF8040] mt-1" />
                <div>
                  <p>Mon-Fri: 8AM-8PM</p>
                  <p>Sat-Sun: 9AM-6PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm">
              © 2025 TechFix Pro. All rights reserved.
            </p>
            <div className="mt-4 md:mt-0 flex space-x-6">
              <a href="#" className="text-gray-300 hover:text-[#FF8040] text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-300 hover:text-[#FF8040] text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-300 hover:text-[#FF8040] text-sm transition-colors">Cookie Policy</a>
            </div>
          </div>
          <div className="mt-4 text-center">
            <p className="text-gray-400 text-sm">
              Licensed & Insured • 30-Day Warranty • Same-Day Service Available • Emergency Repairs 24/7
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;