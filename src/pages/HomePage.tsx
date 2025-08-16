import React from 'react';
import { ArrowRight, Shield, Clock, Wrench, CheckCircle, Star, Laptop, Monitor, HardDrive, Wifi } from 'lucide-react';
import { Link } from 'react-router-dom';
const HomePage: React.FC = () => {
  const services = [
    {
      icon: <Laptop className="w-8 h-8" />,
      title: "Laptop Repair",
      description: "Screen replacement, keyboard repair, battery issues",
      // price: "From $59"
    },
    {
      icon: <Monitor className="w-8 h-8" />,
      title: "Desktop Repair",
      description: "Hardware upgrades, performance optimization",
      // price: "From $79"
    },
    {
      icon: <HardDrive className="w-8 h-8" />,
      title: "Data Recovery",
      description: "Recover lost files and corrupted drives",
      // price: "From $99"
    },
    {
      icon: <Wifi className="w-8 h-8" />,
      title: "Network Setup",
      description: "WiFi configuration and troubleshooting",
      // price: "From $69"
    }
  ];

  const features = [
    "15+ Years of Experience",
    "Same-Day Service Available",
    "30-Day Warranty on Repairs",
    "Free Diagnostics",
    "Certified Technicians",
    "Transparent Pricing"
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Business Owner",
      rating: 5,
      comment: "Excellent service! They recovered all my important business files when my laptop crashed."
    },
    {
      name: "Mike Chen",
      role: "Student",
      rating: 5,
      comment: "Fast and affordable. Fixed my gaming laptop the same day I brought it in."
    },
    {
      name: "Emily Davis",
      role: "Freelancer",
      rating: 5,
      comment: "Professional team with great customer service. Highly recommend!"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      {/* <section className="bg-gradient-to-br from-[#001BB7] via-[#0046FF] to-[#001BB7] text-white py-20"> */}
      <section className="bg-[#568F87] text-white py-20">
  
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Expert Computer Repair Services
              </h1>
              <p className="text-xl mb-8 text-blue-100 leading-relaxed">
                Professional, fast, and reliable computer repair services. We fix laptops, desktops, 
                and recover your precious data with 15+ years of experience.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <button className="bg-[#FF8040] text-white px-8 py-4 rounded-lg hover:bg-[#e6723a] transition-all transform hover:scale-105 flex items-center justify-center group shadow-lg">
                 <Link to='/BookingPage'>Schedule Repair</Link> 
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-[#001BB7] transition-colors">
                  Call Now: (555) 123-4567
                </button>
              </div>
              
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <Shield className="w-8 h-8 mx-auto mb-2 text-[#FF8040]" />
                  <div className="text-2xl font-bold">99%</div>
                  <div className="text-sm text-blue-200">Success Rate</div>
                </div>
                <div className="text-center">
                  <Clock className="w-8 h-8 mx-auto mb-2 text-[#FF8040]" />
                  <div className="text-2xl font-bold">24Hr</div>
                  <div className="text-sm text-blue-200">Quick Service</div>
                </div>
                <div className="text-center">
                  <Wrench className="w-8 h-8 mx-auto mb-2 text-[#FF8040]" />
                  <div className="text-2xl font-bold">15+</div>
                  <div className="text-sm text-blue-200">Years Experience</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <img 
                  src="https://images.pexels.com/photos/4705635/pexels-photo-4705635.jpeg" 
                  alt="Computer repair technician working" 
                  className="rounded-lg w-full h-80 object-cover"
                />
                <div className="absolute -bottom-4 -right-4 bg-[#FF8040] text-white p-4 rounded-lg shadow-lg">
                  <div className="text-2xl font-bold">FREE</div>
                  <div className="text-sm">Diagnostics</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-[#E9E9E9]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#001BB7] mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional computer repair and maintenance services with guaranteed results
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 p-6 group"
              >
                <div className="text-[#0046FF] group-hover:text-[#FF8040] transition-colors duration-300 mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-[#001BB7] mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="flex justify-between items-center">
                  


                    <Link
                      to="/services"
                      className="bg-[#FF8040] text-white px-4 py-2 rounded-lg hover:bg-[#e6723a] transition-colors text-sm"
                    >
                      Learn More
                    </Link>

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#001BB7] mb-6">
                Why Choose TechFix Pro?
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                With over 15 years of experience in computer repair and IT services, we've built a reputation 
                for reliable, fast, and affordable solutions.
              </p>
              
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-[#FF8040] mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
              
              <button className="bg-[#FF8040] text-white px-8 py-4 rounded-lg hover:bg-[#001BB7] transition-colors shadow-lg">
                Learn More About Us
              </button>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/9242928/pexels-photo-9242928.jpeg" 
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
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#E9E9E9]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#001BB7] mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, starIndex) => (
                    <Star key={starIndex} className="w-5 h-5 text-[#FF8040] fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.comment}"</p>
                <div>
                  <h4 className="font-bold text-[#001BB7]">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#568F87] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Fix Your Computer?</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Don't let computer problems slow you down. Contact us today for fast, reliable repair services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#FF8040] text-white px-8 py-4 rounded-lg hover:bg-[#e6723a] transition-colors shadow-lg">
              Schedule Service Now
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-[#001BB7] transition-colors">
              Get Free Quote
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;