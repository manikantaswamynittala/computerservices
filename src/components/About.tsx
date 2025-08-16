import React from 'react';
import { Award, Users, Clock, CheckCircle } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: <Award className="w-8 h-8" />, number: "15+", label: "Years Experience" },
    { icon: <Users className="w-8 h-8" />, number: "5000+", label: "Happy Customers" },
    { icon: <Clock className="w-8 h-8" />, number: "24/7", label: "Support Available" },
    { icon: <CheckCircle className="w-8 h-8" />, number: "99%", label: "Success Rate" }
  ];

  const features = [
    "Certified technicians with industry expertise",
    "Same-day service for urgent repairs",
    "30-day warranty on all repairs",
    "Free diagnostics and consultation",
    "Transparent pricing with no hidden fees",
    "On-site and remote support options"
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Why Choose TechFix Pro?
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              With over 15 years of experience in computer repair and IT services, we've built a reputation 
              for reliable, fast, and affordable solutions. Our certified technicians use the latest tools 
              and techniques to diagnose and fix your computer problems quickly.
            </p>
            
            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
            
            <button className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors">
              Learn More About Us
            </button>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/4489702/pexels-photo-4489702.jpeg?auto=compress&cs=tinysrgb&w=600" 
              alt="Computer repair workshop" 
              className="rounded-lg shadow-lg w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-2xl font-bold mb-2">Professional Workshop</h3>
              <p className="text-lg">Equipped with latest tools and technology</p>
            </div>
          </div>
        </div>
        
        <div className="mt-20">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-600">
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;