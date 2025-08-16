import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, Building, Users, Globe } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
    interest: 'general'
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: <Mail className="h-8 w-8" />,
      title: 'Email Us',
      info: 'contact@nordtek.fi',
      description: 'Send us an email anytime',
      gradient: 'from-emerald-400 to-teal-400'
    },
    {
      icon: <Phone className="h-8 w-8" />,
      title: 'Call Us',
      info: '+358 44 915 0653',
      description: 'Mon-Fri from 8am to 6pm',
      gradient: 'from-teal-400 to-cyan-400'
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: '24/7 Support',
      info: 'Always Available',
      description: 'Round-the-clock assistance',
      gradient: 'from-cyan-400 to-blue-400'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-gray-950 via-emerald-950 to-gray-950 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%2310b981%22 fill-opacity=%220.1%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Get in
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent"> Touch</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to transform your enterprise operations? Our team of experts is here to help you 
            discover how Nordtek can revolutionize your business.
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Multiple Ways to
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent"> Connect</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Choose the most convenient way to reach our team. We're here to help you succeed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="group relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-emerald-400/50 transition-all duration-300 text-center hover:transform hover:scale-105"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${info.gradient} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-gray-900">
                    {info.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{info.title}</h3>
                <p className="text-lg text-emerald-400 font-medium mb-2">{info.info}</p>
                <p className="text-gray-400 text-sm">{info.description}</p>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 md:p-12 shadow-2xl">
              <div className="text-center mb-10">
                <div className="w-20 h-20 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send className="h-10 w-10 text-gray-900" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Send us a message</h2>
                <p className="text-gray-300 text-lg">Tell us about your project and we'll get back to you within 24 hours.</p>
              </div>
              
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-24 h-24 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="h-12 w-12 text-gray-900" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">Message Sent Successfully!</h3>
                  <p className="text-gray-300 text-lg mb-6">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-gradient-to-r from-emerald-400 to-teal-500 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:from-emerald-500 hover:to-teal-600 transition-all duration-200"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="group">
                      <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-3 group-focus-within:text-emerald-400 transition-colors">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all duration-200 hover:border-gray-500"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div className="group">
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-3 group-focus-within:text-emerald-400 transition-colors">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all duration-200 hover:border-gray-500"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="group">
                      <label htmlFor="company" className="block text-sm font-semibold text-gray-300 mb-3 group-focus-within:text-emerald-400 transition-colors">
                        Company Name
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all duration-200 hover:border-gray-500"
                        placeholder="Your company name"
                      />
                    </div>
                    <div className="group">
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-300 mb-3 group-focus-within:text-emerald-400 transition-colors">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all duration-200 hover:border-gray-500"
                        placeholder="+358 44 915 0653"
                      />
                    </div>
                  </div>
                  
                  <div className="group">
                    <label htmlFor="interest" className="block text-sm font-semibold text-gray-300 mb-3 group-focus-within:text-emerald-400 transition-colors">
                      I'm interested in
                    </label>
                    <select
                      id="interest"
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                      className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all duration-200 hover:border-gray-500"
                    >
                      <option value="general">General Information</option>
                      <option value="demo">Scheduling a Demo</option>
                      <option value="pricing">Pricing Information</option>
                      <option value="support">Technical Support</option>
                      <option value="partnership">Partnership Opportunities</option>
                    </select>
                  </div>
                  
                  <div className="group">
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-3 group-focus-within:text-emerald-400 transition-colors">
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all duration-200 hover:border-gray-500 resize-none"
                      placeholder="Tell us about your project, challenges, and how we can help transform your enterprise operations..."
                    />
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-emerald-400 to-teal-500 text-gray-900 py-4 px-8 rounded-xl font-bold text-lg hover:from-emerald-500 hover:to-teal-600 transition-all duration-200 flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    <Send className="h-6 w-6" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Frequently Asked
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent"> Questions</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Get quick answers to common questions about Nordtek and our services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 hover:border-emerald-400/50 transition-all duration-300">
              <h3 className="text-xl font-semibold text-white mb-3">How long does implementation take?</h3>
              <p className="text-gray-400">Implementation typically takes 3-6 months depending on your organization's size and complexity. We provide dedicated support throughout the process.</p>
            </div>
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 hover:border-emerald-400/50 transition-all duration-300">
              <h3 className="text-xl font-semibold text-white mb-3">Can I customize the system?</h3>
              <p className="text-gray-400">Yes, Nordtek is highly customizable. We work with you to configure workflows, reports, and interfaces to match your specific business needs.</p>
            </div>
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 hover:border-emerald-400/50 transition-all duration-300">
              <h3 className="text-xl font-semibold text-white mb-3">What kind of support do you offer?</h3>
              <p className="text-gray-400">We provide 24/7 technical support, dedicated account managers, comprehensive training, and ongoing optimization services.</p>
            </div>
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 hover:border-emerald-400/50 transition-all duration-300">
              <h3 className="text-xl font-semibold text-white mb-3">Is my data secure?</h3>
              <p className="text-gray-400">Absolutely. We use bank-level encryption, multi-factor authentication, and regular security audits to protect your data.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;