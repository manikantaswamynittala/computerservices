import React from 'react';
import { Laptop, Monitor, HardDrive, Shield, Wifi, Settings } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Laptop className="w-12 h-12" />,
      title: "Laptop Repair",
      description: "Screen replacement, keyboard repair, battery replacement, charging port fixes",
      features: ["Screen Repair", "Keyboard Replacement", "Battery Service", "Charging Issues"],
      price: "Starting $59"
    },
    {
      icon: <Monitor className="w-12 h-12" />,
      title: "Desktop Repair",
      description: "Motherboard issues, power supply problems, hardware upgrades, performance optimization",
      features: ["Hardware Diagnosis", "Component Replacement", "Performance Boost", "System Cleanup"],
      price: "Starting $79"
    },
    {
      icon: <HardDrive className="w-12 h-12" />,
      title: "Data Recovery",
      description: "Recover lost files, corrupted hard drives, deleted data, and system crashes",
      features: ["File Recovery", "Drive Repair", "System Restore", "Backup Solutions"],
      price: "Starting $99"
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Virus Removal",
      description: "Complete malware removal, system security, antivirus installation, and prevention",
      features: ["Malware Removal", "Security Setup", "System Optimization", "Prevention Tips"],
      price: "Starting $49"
    },
    {
      icon: <Wifi className="w-12 h-12" />,
      title: "Network Setup",
      description: "WiFi configuration, network troubleshooting, router setup, and connectivity issues",
      features: ["WiFi Setup", "Network Config", "Router Install", "Speed Optimization"],
      price: "Starting $69"
    },
    {
      icon: <Settings className="w-12 h-12" />,
      title: "System Maintenance",
      description: "Regular maintenance, software updates, system optimization, and performance tuning",
      features: ["System Cleanup", "Software Updates", "Performance Tune", "Regular Maintenance"],
      price: "Starting $39"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional computer repair and maintenance services with guaranteed results and competitive pricing
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 p-8 group"
            >
              <div className="text-blue-600 group-hover:text-orange-500 transition-colors duration-300 mb-4">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-blue-600">{service.price}</span>
                <button className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;