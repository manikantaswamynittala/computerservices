import React from 'react';
import { Award, Users, Clock, CheckCircle, Target, Eye, Heart, Zap, Shield, Star } from 'lucide-react';

const AboutPage: React.FC = () => {
  const stats = [
    { icon: <Award className="w-8 h-8" />, number: "15+", label: "Years Experience" },
    { icon: <Users className="w-8 h-8" />, number: "5000+", label: "Happy Customers" },
    { icon: <Clock className="w-8 h-8" />, number: "24/7", label: "Support Available" },
    { icon: <CheckCircle className="w-8 h-8" />, number: "99%", label: "Success Rate" }
  ];

  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Excellence",
      description: "We strive for perfection in every repair and service we provide"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Customer Care",
      description: "Your satisfaction is our top priority, always"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Reliability",
      description: "Dependable service you can trust with your valuable devices"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Innovation",
      description: "Using the latest tools and techniques for optimal results"
    }
  ];

  const team = [
    {
      name: "John Smith",
      role: "Lead Technician",
      experience: "12 Years",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300",
      specialties: ["Laptop Repair", "Data Recovery", "Hardware Upgrades"]
    },
    {
      name: "Sarah Johnson",
      role: "Senior Technician",
      experience: "8 Years",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300",
      specialties: ["Mobile Repair", "Network Setup", "Virus Removal"]
    },
    {
      name: "Mike Chen",
      role: "Data Recovery Specialist",
      experience: "10 Years",
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=300",
      specialties: ["Data Recovery", "RAID Systems", "Forensics"]
    }
  ];

  const certifications = [
    "CompTIA A+ Certified",
    "Microsoft Certified Professional",
    "Apple Certified Mac Technician",
    "Cisco Network Associate",
    "Data Recovery Certified",
    "Mobile Device Certified"
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-[#568F87] text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">About TechFix Pro</h1>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                With over 15 years of experience in computer repair and IT services, we've built a reputation 
                for reliable, fast, and affordable solutions. Our mission is to keep your technology running smoothly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-[#FF8040] text-white px-8 py-4 rounded-lg hover:bg-[#e6723a] transition-colors shadow-lg">
                  Contact Us Today
                </button>
                <button className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-[#001BB7] transition-colors">
                  View Our Services
                </button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/9242928/pexels-photo-9242928.jpeg" 
                alt="Our workshop" 
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-[#E9E9E9] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-[#FF8040]">
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-[#001BB7] mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[#E9E9E9]">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <Target className="w-12 h-12 text-[#FF8040] mb-4" />
              <h2 className="text-3xl font-bold text-[#001BB7] mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                To provide exceptional computer repair and IT services that exceed customer expectations. 
                We believe in transparent pricing, quality workmanship, and building long-term relationships 
                with our clients through reliable service and expert technical support.
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <Eye className="w-12 h-12 text-[#FF8040] mb-4" />
              <h2 className="text-3xl font-bold text-[#001BB7] mb-4">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed">
                To be the most trusted computer repair service in our community, known for our expertise, 
                integrity, and commitment to customer satisfaction. We envision a future where technology 
                problems never slow down our customers' productivity or enjoyment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#001BB7] mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="bg-[#E9E9E9] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-[#FF8040]">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-[#001BB7] mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-[#E9E9E9]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#001BB7] mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">Experienced professionals dedicated to your success</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#001BB7] mb-2">{member.name}</h3>
                  <p className="text-[#FF8040] font-semibold mb-2">{member.role}</p>
                  <p className="text-gray-600 mb-4">{member.experience} Experience</p>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-[#001BB7]">Specialties:</h4>
                    <ul className="space-y-1">
                      {member.specialties.map((specialty, specialtyIndex) => (
                        <li key={specialtyIndex} className="flex items-center text-sm text-gray-600">
                          <Star className="w-3 h-3 text-[#FF8040] mr-2" />
                          {specialty}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#001BB7] mb-4">Certifications & Expertise</h2>
            <p className="text-xl text-gray-600">Industry-recognized qualifications and training</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-[#E9E9E9] rounded-lg p-6 text-center">
                <CheckCircle className="w-8 h-8 text-[#FF8040] mx-auto mb-3" />
                <h3 className="font-semibold text-[#001BB7]">{cert}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#568F87] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Experience the Difference?</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust TechFix Pro with their computer repair needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#FF8040] text-white px-8 py-4 rounded-lg hover:bg-[#e6723a] transition-colors shadow-lg">
              Get Started Today
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-[#001BB7] transition-colors">
              Learn About Our Services
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;