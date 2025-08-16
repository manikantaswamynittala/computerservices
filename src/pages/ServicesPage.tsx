import React from 'react';
import { Laptop, Monitor, HardDrive, Shield, Wifi, Settings, Smartphone, Printer, CheckCircle, Clock, Award } from 'lucide-react';

const ServicesPage: React.FC = () => {
  const services = [
    {
      icon: <Laptop className="w-12 h-12" />,
      title: "Laptop Repair",
      description: "Complete laptop repair services including screen replacement, keyboard repair, battery replacement, and charging port fixes.",
      features: ["Screen Repair & Replacement", "Keyboard Replacement", "Battery Service", "Charging Port Repair", "Motherboard Repair", "Performance Optimization"],
      price: "Starting $59",
      duration: "Same Day",
      warranty: "30 Days"
    },
    {
      icon: <Monitor className="w-12 h-12" />,
      title: "Desktop Repair",
      description: "Professional desktop computer repair including motherboard issues, power supply problems, and hardware upgrades.",
      features: ["Hardware Diagnosis", "Component Replacement", "Performance Boost", "System Cleanup", "RAM Upgrades", "Storage Upgrades"],
      price: "Starting $79",
      duration: "1-2 Days",
      warranty: "30 Days"
    },
    {
      icon: <HardDrive className="w-12 h-12" />,
      title: "Data Recovery",
      description: "Professional data recovery services for lost files, corrupted hard drives, deleted data, and system crashes.",
      features: ["File Recovery", "Drive Repair", "System Restore", "Backup Solutions", "RAID Recovery", "SSD Recovery"],
      price: "Starting $99",
      duration: "2-5 Days",
      warranty: "Data Guarantee"
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Virus Removal",
      description: "Complete malware removal, system security setup, antivirus installation, and prevention strategies.",
      features: ["Malware Removal", "Security Setup", "System Optimization", "Prevention Tips", "Firewall Configuration", "Security Training"],
      price: "Starting $49",
      duration: "Same Day",
      warranty: "30 Days"
    },
    {
      icon: <Wifi className="w-12 h-12" />,
      title: "Network Setup",
      description: "Professional network setup including WiFi configuration, router setup, and connectivity troubleshooting.",
      features: ["WiFi Setup", "Network Configuration", "Router Installation", "Speed Optimization", "Security Setup", "Range Extension"],
      price: "Starting $69",
      duration: "Same Day",
      warranty: "30 Days"
    },
    {
      icon: <Settings className="w-12 h-12" />,
      title: "System Maintenance",
      description: "Regular maintenance services including software updates, system optimization, and performance tuning.",
      features: ["System Cleanup", "Software Updates", "Performance Tuning", "Regular Maintenance", "Driver Updates", "Registry Cleanup"],
      price: "Starting $39",
      duration: "Same Day",
      warranty: "30 Days"
    },
    {
      icon: <Smartphone className="w-12 h-12" />,
      title: "Mobile Device Repair",
      description: "Smartphone and tablet repair services including screen replacement, battery replacement, and software issues.",
      features: ["Screen Replacement", "Battery Replacement", "Software Issues", "Water Damage Repair", "Charging Port Repair", "Camera Repair"],
      price: "Starting $89",
      duration: "Same Day",
      warranty: "30 Days"
    },
    {
      icon: <Printer className="w-12 h-12" />,
      title: "Printer & Peripheral Setup",
      description: "Printer setup, troubleshooting, and repair services for all types of printers and computer peripherals.",
      features: ["Printer Setup", "Driver Installation", "Network Printing", "Troubleshooting", "Maintenance", "Peripheral Setup"],
      price: "Starting $29",
      duration: "Same Day",
      warranty: "30 Days"
    }
  ];

  const processSteps = [
    {
      step: "1",
      title: "Diagnosis",
      description: "Free comprehensive diagnosis to identify the problem"
    },
    {
      step: "2",
      title: "Quote",
      description: "Transparent pricing with no hidden fees"
    },
    {
      step: "3",
      title: "Repair",
      description: "Professional repair using quality parts"
    },
    {
      step: "4",
      title: "Testing",
      description: "Thorough testing to ensure everything works perfectly"
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-[#568F87] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Comprehensive computer repair and IT services with guaranteed results and competitive pricing
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-[#E9E9E9]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 p-6 group"
              >
                <div className="text-[#0046FF] group-hover:text-[#FF8040] transition-colors duration-300 mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-[#001BB7] mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{service.description}</p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="w-3 h-3 text-[#FF8040] mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Price:</span>
                    <span className="font-bold text-[#0046FF]">{service.price}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-semibold">{service.duration}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Warranty:</span>
                    <span className="font-semibold">{service.warranty}</span>
                  </div>
                </div>
                
                <button className="w-full bg-[#FF8040] text-white py-2 rounded-lg hover:bg-[#e6723a] transition-colors">
                  Book Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#001BB7] mb-4">Our Repair Process</h2>
            <p className="text-xl text-gray-600">Simple, transparent, and efficient</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-[#FF8040] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-[#001BB7] mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-[#E9E9E9]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#001BB7] mb-4">Why Choose Our Services?</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 text-center shadow-lg">
              <Clock className="w-12 h-12 text-[#FF8040] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-[#001BB7] mb-3">Fast Turnaround</h3>
              <p className="text-gray-600">Most repairs completed same day or within 24 hours</p>
            </div>
            
            <div className="bg-white rounded-xl p-8 text-center shadow-lg">
              <Award className="w-12 h-12 text-[#FF8040] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-[#001BB7] mb-3">Quality Guarantee</h3>
              <p className="text-gray-600">30-day warranty on all repairs and services</p>
            </div>
            
            <div className="bg-white rounded-xl p-8 text-center shadow-lg">
              <Shield className="w-12 h-12 text-[#FF8040] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-[#001BB7] mb-3">Certified Technicians</h3>
              <p className="text-gray-600">Experienced professionals with industry certifications</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#568F87] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Need Computer Repair?</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Get your device fixed by our expert technicians. Free diagnosis and transparent pricing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#FF8040] text-white px-8 py-4 rounded-lg hover:bg-[#e6723a] transition-colors shadow-lg">
              Schedule Service
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-[#001BB7] transition-colors">
              Call (555) 123-4567
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;