import React from 'react';
import { ArrowRight, Shield, Clock, Wrench } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="text-white py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Expert Computer Repair Services
            </h1>
            <p className="text-xl mb-8 text-blue-100 leading-relaxed">
              Professional, fast, and reliable computer repair services. We fix laptops, desktops, 
              and recover your precious data with 15+ years of experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="bg-orange-500 text-white px-8 py-4 rounded-lg hover:bg-orange-600 transition-all transform hover:scale-105 flex items-center justify-center group">
                Schedule Repair
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-blue-900 transition-colors">
                Call Now: (555) 123-4567
              </button>
            </div>
            
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <Shield className="w-8 h-8 mx-auto mb-2 text-orange-400" />
                <div className="text-2xl font-bold">99%</div>
                <div className="text-sm text-blue-200">Success Rate</div>
              </div>
              <div className="text-center">
                <Clock className="w-8 h-8 mx-auto mb-2 text-orange-400" />
                <div className="text-2xl font-bold">24Hr</div>
                <div className="text-sm text-blue-200">Quick Service</div>
              </div>
              <div className="text-center">
                <Wrench className="w-8 h-8 mx-auto mb-2 text-orange-400" />
                <div className="text-2xl font-bold">15+</div>
                <div className="text-sm text-blue-200">Years Experience</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <img 
                src="https://images.pexels.com/photos/4792728/pexels-photo-4792728.jpeg?auto=compress&cs=tinysrgb&w=600" 
                alt="Computer repair technician working" 
                className="rounded-lg w-full h-80 object-cover"
              />
              <div className="absolute -bottom-4 -right-4 bg-orange-500 text-white p-4 rounded-lg shadow-lg">
                <div className="text-2xl font-bold">FREE</div>
                <div className="text-sm">Diagnostics</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;