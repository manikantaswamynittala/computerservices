import React, { useState } from 'react';
import { Calendar, Clock, User, Phone, Mail, MapPin, CheckCircle, AlertCircle } from 'lucide-react';

const BookingPage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    service: '',
    date: '',
    time: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    deviceType: '',
    issue: '',
    urgency: 'normal',
    serviceType: 'drop-off'
  });

  const services = [
    { id: 'laptop-repair', name: 'Laptop Repair', price: 'From $59', duration: '1-2 hours' },
    { id: 'desktop-repair', name: 'Desktop Repair', price: 'From $79', duration: '2-4 hours' },
    { id: 'data-recovery', name: 'Data Recovery', price: 'From $99', duration: '1-3 days' },
    { id: 'virus-removal', name: 'Virus Removal', price: 'From $49', duration: '1-2 hours' },
    { id: 'network-setup', name: 'Network Setup', price: 'From $69', duration: '1-2 hours' },
    { id: 'system-maintenance', name: 'System Maintenance', price: 'From $39', duration: '1 hour' },
    { id: 'mobile-repair', name: 'Mobile Device Repair', price: 'From $89', duration: '1-2 hours' },
    { id: 'printer-setup', name: 'Printer Setup', price: 'From $29', duration: '30 min' }
  ];

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value
    });
  };

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handlePrevious = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle booking submission
    console.log('Booking submitted:', bookingData);
    setStep(5); // Show confirmation
  };

  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-[#568F87] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Book Your Service</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Schedule your computer repair service in just a few simple steps
          </p>
        </div>
      </section>

      {/* Progress Indicator */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex justify-center">
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4].map((stepNumber) => (
                <div key={stepNumber} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    step >= stepNumber 
                      ? 'bg-[#FF8040] text-white' 
                      : 'bg-[#E9E9E9] text-gray-500'
                  }`}>
                    {stepNumber}
                  </div>
                  {stepNumber < 4 && (
                    <div className={`w-16 h-1 mx-2 ${
                      step > stepNumber ? 'bg-[#FF8040]' : 'bg-[#E9E9E9]'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center mt-4">
            <div className="grid grid-cols-4 gap-8 text-center text-sm">
              <span className={step >= 1 ? 'text-[#FF8040] font-semibold' : 'text-gray-500'}>Service</span>
              <span className={step >= 2 ? 'text-[#FF8040] font-semibold' : 'text-gray-500'}>Date & Time</span>
              <span className={step >= 3 ? 'text-[#FF8040] font-semibold' : 'text-gray-500'}>Details</span>
              <span className={step >= 4 ? 'text-[#FF8040] font-semibold' : 'text-gray-500'}>Confirmation</span>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20 bg-[#E9E9E9]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {step === 1 && (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-[#001BB7] mb-6">Select Your Service</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {services.map((service) => (
                    <div 
                      key={service.id}
                      className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
                        bookingData.service === service.id
                          ? 'border-[#FF8040] bg-orange-50'
                          : 'border-gray-200 hover:border-[#0046FF]'
                      }`}
                      onClick={() => setBookingData({...bookingData, service: service.id})}
                    >
                      <h3 className="text-xl font-bold text-[#001BB7] mb-2">{service.name}</h3>
                      <p className="text-[#FF8040] font-semibold mb-2">{service.price}</p>
                      <p className="text-gray-600 text-sm">Duration: {service.duration}</p>
                    </div>
                  ))}
                </div>
                <div className="flex justify-end mt-8">
                  <button 
                    onClick={handleNext}
                    disabled={!bookingData.service}
                    className="bg-[#FF8040] text-white px-8 py-3 rounded-lg hover:bg-[#e6723a] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    Next Step
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-[#001BB7] mb-6">Choose Date & Time</h2>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
                    <input 
                      type="date"
                      name="date"
                      value={bookingData.date}
                      onChange={handleInputChange}
                      min={getMinDate()}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF8040] focus:outline-none"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Service Type</label>
                    <select 
                      name="serviceType"
                      value={bookingData.serviceType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF8040] focus:outline-none"
                    >
                      <option value="drop-off">Drop-off at Store</option>
                      <option value="pickup">Pickup Service (+$20)</option>
                      <option value="on-site">On-site Service (+$50)</option>
                    </select>
                  </div>
                </div>
                
                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 mb-4">Available Time Slots</label>
                  <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setBookingData({...bookingData, time})}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          bookingData.time === time
                            ? 'border-[#FF8040] bg-orange-50 text-[#FF8040]'
                            : 'border-gray-200 hover:border-[#0046FF]'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="flex justify-between mt-8">
                  <button 
                    onClick={handlePrevious}
                    className="bg-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-400 transition-colors"
                  >
                    Previous
                  </button>
                  <button 
                    onClick={handleNext}
                    disabled={!bookingData.date || !bookingData.time}
                    className="bg-[#FF8040] text-white px-8 py-3 rounded-lg hover:bg-[#e6723a] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    Next Step
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-[#001BB7] mb-6">Your Information</h2>
                
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                      <input 
                        type="text"
                        name="firstName"
                        value={bookingData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF8040] focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                      <input 
                        type="text"
                        name="lastName"
                        value={bookingData.lastName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF8040] focus:outline-none"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                      <input 
                        type="email"
                        name="email"
                        value={bookingData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF8040] focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                      <input 
                        type="tel"
                        name="phone"
                        value={bookingData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF8040] focus:outline-none"
                        required
                      />
                    </div>
                  </div>
                  
                  {bookingData.serviceType !== 'drop-off' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Address *</label>
                      <input 
                        type="text"
                        name="address"
                        value={bookingData.address}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF8040] focus:outline-none"
                        placeholder="Full address for pickup/on-site service"
                        required
                      />
                    </div>
                  )}
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Device Type</label>
                      <input 
                        type="text"
                        name="deviceType"
                        value={bookingData.deviceType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF8040] focus:outline-none"
                        placeholder="e.g., Dell Laptop, HP Desktop"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Urgency</label>
                      <select 
                        name="urgency"
                        value={bookingData.urgency}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF8040] focus:outline-none"
                      >
                        <option value="normal">Normal</option>
                        <option value="urgent">Urgent (+$25)</option>
                        <option value="emergency">Emergency (+$50)</option>
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Describe the Issue</label>
                    <textarea 
                      name="issue"
                      value={bookingData.issue}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF8040] focus:outline-none resize-none"
                      placeholder="Please describe the problem you're experiencing..."
                    ></textarea>
                  </div>
                </form>
                
                <div className="flex justify-between mt-8">
                  <button 
                    onClick={handlePrevious}
                    className="bg-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-400 transition-colors"
                  >
                    Previous
                  </button>
                  <button 
                    onClick={handleNext}
                    disabled={!bookingData.firstName || !bookingData.lastName || !bookingData.email || !bookingData.phone}
                    className="bg-[#FF8040] text-white px-8 py-3 rounded-lg hover:bg-[#e6723a] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    Review Booking
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-[#001BB7] mb-6">Review Your Booking</h2>
                
                <div className="space-y-6">
                  <div className="bg-[#E9E9E9] rounded-lg p-6">
                    <h3 className="text-xl font-bold text-[#001BB7] mb-4">Service Details</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-gray-600">Service:</p>
                        <p className="font-semibold">{services.find(s => s.id === bookingData.service)?.name}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Service Type:</p>
                        <p className="font-semibold capitalize">{bookingData.serviceType.replace('-', ' ')}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Date:</p>
                        <p className="font-semibold">{new Date(bookingData.date).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Time:</p>
                        <p className="font-semibold">{bookingData.time}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-[#E9E9E9] rounded-lg p-6">
                    <h3 className="text-xl font-bold text-[#001BB7] mb-4">Contact Information</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-gray-600">Name:</p>
                        <p className="font-semibold">{bookingData.firstName} {bookingData.lastName}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Email:</p>
                        <p className="font-semibold">{bookingData.email}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Phone:</p>
                        <p className="font-semibold">{bookingData.phone}</p>
                      </div>
                      {bookingData.address && (
                        <div>
                          <p className="text-gray-600">Address:</p>
                          <p className="font-semibold">{bookingData.address}</p>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {bookingData.issue && (
                    <div className="bg-[#E9E9E9] rounded-lg p-6">
                      <h3 className="text-xl font-bold text-[#001BB7] mb-4">Issue Description</h3>
                      <p className="text-gray-700">{bookingData.issue}</p>
                    </div>
                  )}
                </div>
                
                <div className="flex justify-between mt-8">
                  <button 
                    onClick={handlePrevious}
                    className="bg-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-400 transition-colors"
                  >
                    Previous
                  </button>
                  <button 
                    onClick={handleSubmit}
                    className="bg-[#FF8040] text-white px-8 py-3 rounded-lg hover:bg-[#e6723a] transition-colors"
                  >
                    Confirm Booking
                  </button>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
                <h2 className="text-3xl font-bold text-[#001BB7] mb-6">Booking Confirmed!</h2>
                <p className="text-xl text-gray-600 mb-8">
                  Thank you for choosing TechFix Pro. We've received your booking and will contact you shortly to confirm the details.
                </p>
                
                <div className="bg-[#E9E9E9] rounded-lg p-6 mb-8">
                  <h3 className="text-xl font-bold text-[#001BB7] mb-4">Booking Reference</h3>
                  <p className="text-2xl font-bold text-[#FF8040]">#TFP-{Date.now().toString().slice(-6)}</p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="bg-[#0046FF] text-white px-8 py-3 rounded-lg hover:bg-[#001BB7] transition-colors">
                    View Booking Details
                  </button>
                  <button 
                    onClick={() => {
                      setStep(1);
                      setBookingData({
                        service: '',
                        date: '',
                        time: '',
                        firstName: '',
                        lastName: '',
                        email: '',
                        phone: '',
                        address: '',
                        deviceType: '',
                        issue: '',
                        urgency: 'normal',
                        serviceType: 'drop-off'
                      });
                    }}
                    className="bg-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-400 transition-colors"
                  >
                    Book Another Service
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookingPage;