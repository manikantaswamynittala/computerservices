import React from 'react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-blue-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-xl text-blue-100">
            Ready to fix your computer? Contact us for a free consultation
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-8">Contact Information</h3>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <Phone className="w-6 h-6 text-orange-400 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-semibold mb-1">Phone</h4>
                  <p className="text-blue-100">+1 (555) 123-4567</p>
                  <p className="text-blue-100">+1 (555) 987-6543</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Mail className="w-6 h-6 text-orange-400 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-semibold mb-1">Email</h4>
                  <p className="text-blue-100">info@techfixpro.com</p>
                  <p className="text-blue-100">support@techfixpro.com</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-orange-400 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-semibold mb-1">Location</h4>
                  <p className="text-blue-100">123 Tech Street</p>
                  <p className="text-blue-100">Digital City, DC 12345</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Clock className="w-6 h-6 text-orange-400 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-semibold mb-1">Business Hours</h4>
                  <p className="text-blue-100">Monday - Friday: 8:00 AM - 8:00 PM</p>
                  <p className="text-blue-100">Saturday - Sunday: 9:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 p-6 bg-orange-500 rounded-lg">
              <h4 className="text-xl font-bold mb-2">Emergency Service</h4>
              <p className="mb-4">Computer won't start? Data emergency? We offer 24/7 emergency repair services.</p>
              <button className="bg-white text-orange-500 px-6 py-2 rounded-lg hover:bg-gray-100 transition-colors font-semibold">
                Call Emergency Line
              </button>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-6">Send Us a Message</h3>
            
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">First Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-blue-200 focus:border-orange-400 focus:outline-none"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Last Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-blue-200 focus:border-orange-400 focus:outline-none"
                    placeholder="Doe"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-blue-200 focus:border-orange-400 focus:outline-none"
                  placeholder="john@example.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <input 
                  type="tel" 
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-blue-200 focus:border-orange-400 focus:outline-none"
                  placeholder="(555) 123-4567"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Service Needed</label>
                <select className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:border-orange-400 focus:outline-none">
                  <option value="">Select a service</option>
                  <option value="laptop-repair">Laptop Repair</option>
                  <option value="desktop-repair">Desktop Repair</option>
                  <option value="data-recovery">Data Recovery</option>
                  <option value="virus-removal">Virus Removal</option>
                  <option value="network-setup">Network Setup</option>
                  <option value="system-maintenance">System Maintenance</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-blue-200 focus:border-orange-400 focus:outline-none resize-none"
                  placeholder="Describe your computer issue or service request..."
                ></textarea>
              </div>
              
              <button className="w-full bg-orange-500 text-white px-6 py-4 rounded-lg hover:bg-orange-600 transition-colors flex items-center justify-center group">
                Send Message
                <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;