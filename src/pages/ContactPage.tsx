import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, Calendar, Globe } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const contactMethods = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      details: ["+1 (555) 123-4567", "+1 (555) 987-6543"],
      description: "Call us for immediate assistance"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      details: ["info@techfixpro.com", "support@techfixpro.com"],
      description: "Send us your questions anytime"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Location",
      details: ["123 Tech Street", "Digital City, DC 12345"],
      description: "Visit our repair center"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Hours",
      details: ["Mon-Fri: 8AM-8PM", "Sat-Sun: 9AM-6PM"],
      description: "We're here when you need us"
    }
  ];

  const services = [
    "Laptop Repair",
    "Desktop Repair",
    "Data Recovery",
    "Virus Removal",
    "Network Setup",
    "System Maintenance",
    "Mobile Device Repair",
    "Printer Setup",
    "Other"
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-[#568F87] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Get In Touch</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Ready to fix your computer? Contact us for a free consultation and let our experts help you
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-[#E9E9E9]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactMethods.map((method, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
                <div className="bg-[#FF8040] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  {method.icon}
                </div>
                <h3 className="text-xl font-bold text-[#001BB7] mb-3">{method.title}</h3>
                <div className="space-y-1 mb-3">
                  {method.details.map((detail, detailIndex) => (
                    <p key={detailIndex} className="text-gray-700 font-medium">{detail}</p>
                  ))}
                </div>
                <p className="text-gray-600 text-sm">{method.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-[#001BB7] mb-6">Send Us a Message</h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and we'll get back to you within 24 hours. For urgent repairs, 
                please call us directly.
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                    <input 
                      type="text" 
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF8040] focus:outline-none transition-colors"
                      placeholder="John"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                    <input 
                      type="text" 
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF8040] focus:outline-none transition-colors"
                      placeholder="Doe"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF8040] focus:outline-none transition-colors"
                    placeholder="john@example.com"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF8040] focus:outline-none transition-colors"
                    placeholder="(555) 123-4567"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Service Needed</label>
                  <select 
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF8040] focus:outline-none transition-colors"
                  >
                    <option value="">Select a service</option>
                    {services.map((service, index) => (
                      <option key={index} value={service}>{service}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                  <textarea 
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF8040] focus:outline-none transition-colors resize-none"
                    placeholder="Describe your computer issue or service request..."
                    required
                  ></textarea>
                </div>
                
                <button 
                  type="submit"
                  className="w-full bg-[#FF8040] text-white px-6 py-4 rounded-lg hover:bg-[#e6723a] transition-colors flex items-center justify-center group shadow-lg"
                >
                  Send Message
                  <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
            
            {/* Additional Info */}
            <div>
              <h2 className="text-3xl font-bold text-[#001BB7] mb-6">Visit Our Location</h2>
              
              {/* Map Placeholder */}
              <div className="bg-[#E9E9E9] rounded-lg h-64 mb-8 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-[#FF8040] mx-auto mb-2" />
                  <p className="text-gray-600">Interactive Map</p>
                  <p className="text-sm text-gray-500">123 Tech Street, Digital City, DC 12345</p>
                </div>
              </div>
              
              {/* Emergency Service */}
              <div className="bg-[#FF8040] text-white rounded-xl p-6 mb-8">
                <h3 className="text-xl font-bold mb-3">Emergency Service Available</h3>
                <p className="mb-4">
                  Computer won't start? Data emergency? We offer 24/7 emergency repair services 
                  for critical situations.
                </p>
                <button className="bg-white text-[#FF8040] px-6 py-2 rounded-lg hover:bg-gray-100 transition-colors font-semibold">
                  Call Emergency Line
                </button>
              </div>
              
              {/* Quick Contact Options */}
              <div className="space-y-4">
                <div className="flex items-center p-4 bg-[#E9E9E9] rounded-lg">
                  <MessageCircle className="w-6 h-6 text-[#0046FF] mr-4" />
                  <div>
                    <h4 className="font-semibold text-[#001BB7]">Live Chat</h4>
                    <p className="text-gray-600 text-sm">Chat with our support team online</p>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-[#E9E9E9] rounded-lg">
                  <Calendar className="w-6 h-6 text-[#0046FF] mr-4" />
                  <div>
                    <h4 className="font-semibold text-[#001BB7]">Schedule Appointment</h4>
                    <p className="text-gray-600 text-sm">Book a convenient time for service</p>
                  </div>
                </div>
                
                <div className="flex items-center p-4 bg-[#E9E9E9] rounded-lg">
                  <Globe className="w-6 h-6 text-[#0046FF] mr-4" />
                  <div>
                    <h4 className="font-semibold text-[#001BB7]">Remote Support</h4>
                    <p className="text-gray-600 text-sm">Get help from anywhere with remote assistance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-[#E9E9E9]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#001BB7] mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Quick answers to common questions</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-bold text-[#001BB7] mb-3">How long do repairs typically take?</h3>
              <p className="text-gray-600">Most repairs are completed within 24-48 hours. Simple issues like virus removal can often be done the same day.</p>
            </div>
            
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-bold text-[#001BB7] mb-3">Do you offer warranties on repairs?</h3>
              <p className="text-gray-600">Yes, we provide a 30-day warranty on all repairs and services. If the same issue occurs, we'll fix it free of charge.</p>
            </div>
            
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-bold text-[#001BB7] mb-3">Is the diagnosis really free?</h3>
              <p className="text-gray-600">Absolutely! We provide free diagnostics to identify the problem. You only pay if you decide to proceed with the repair.</p>
            </div>
            
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-bold text-[#001BB7] mb-3">Do you provide on-site service?</h3>
              <p className="text-gray-600">Yes, we offer on-site service for businesses and home users within our service area for an additional fee.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;