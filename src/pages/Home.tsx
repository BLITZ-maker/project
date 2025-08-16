import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Users, BarChart3, Truck, Building, Brain, Linkedin, ExternalLink } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: <Users className="h-8 w-8" />,
      title: "Sales Management",
      description: "Complete CRM, order management, and sales forecasting in one platform"
    },
    {
      icon: <BarChart3 className="h-8 w-8" />,
      title: "Financial Control",
      description: "Real-time financial tracking, reporting, and comprehensive accounting"
    },
    {
      icon: <Truck className="h-8 w-8" />,
      title: "Smart Logistics",
      description: "AI-powered supply chain optimization and inventory management"
    },
    {
      icon: <Building className="h-8 w-8" />,
      title: "Construction & Installation",
      description: "Project management, documentation, and resource coordination"
    },
    {
      icon: <Brain className="h-8 w-8" />,
      title: "AI Integration",
      description: "Intelligent automation and predictive analytics across all modules"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Enterprise Security",
      description: "Bank-level security with role-based access and audit trails"
    }
  ];

  // LinkedIn feed posts - replace with actual LinkedIn API integration
  const linkedinPosts = [
    {
      id: 1,
      content: "Excited to announce our latest AI-powered enterprise management features! 🚀 Our team has been working tirelessly to bring you the most advanced automation tools yet.",
      author: "Nordtek",
      timestamp: "2 hours ago",
      likes: 156,
      comments: 23,
      shares: 12
    },
    {
      id: 2,
      content: "Proud to be recognized as a leader in enterprise software innovation! 🏆 Thank you to our amazing team and customers for making this possible.",
      author: "Nordtek",
      timestamp: "1 day ago",
      likes: 234,
      comments: 45,
      shares: 18
    },
    {
      id: 3,
      content: "Join us at the upcoming Enterprise Tech Summit where we'll be showcasing our revolutionary unified management platform. See you there! 👋",
      author: "Nordtek",
      timestamp: "3 days ago",
      likes: 89,
      comments: 15,
      shares: 8
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Hero Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/images/hero bg dubai.jpg" 
            alt="Dubai skyline at sunrise/sunset with Burj Khalifa and modern architecture"
            className="w-full h-full object-cover"
          />
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%2310b981%22 fill-opacity=%220.1%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Enterprise
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent"> Intelligence</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Unify your operations with our comprehensive solutions. 
            From sales to logistics, powered by AI for tomorrow's enterprise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/solutions"
              className="bg-gradient-to-r from-emerald-400 to-teal-500 text-gray-900 px-8 py-4 rounded-lg font-semibold hover:from-emerald-500 hover:to-teal-600 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg"
            >
              <span>Explore Solutions</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              to="/request-demo"
              className="border-2 border-emerald-400 text-emerald-400 px-8 py-4 rounded-lg font-semibold hover:bg-emerald-400 hover:text-gray-900 transition-all duration-200"
            >
              Request Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Complete Enterprise
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent"> Ecosystem</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Every module designed to work seamlessly together, creating a unified platform that grows with your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 hover:border-emerald-400/50 transition-all duration-300 group"
              >
                <div className="text-emerald-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gradient-to-br from-emerald-900 via-teal-900 to-emerald-950 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%2310b981%22 fill-opacity=%220.1%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Trusted by
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent"> Industry Leaders</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our proven track record speaks for itself. See how we're transforming enterprises worldwide.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Shield className="h-8 w-8 text-gray-900" />
              </div>
              <div className="text-5xl md:text-6xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors duration-300">ISO 9001</div>
              <div className="text-gray-300 text-lg font-medium mb-2">Compliant</div>
              <div className="text-emerald-400 text-sm">follows the standards</div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Shield className="h-8 w-8 text-gray-900" />
              </div>
              <div className="text-5xl md:text-6xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors duration-300">99.9%</div>
              <div className="text-gray-300 text-lg font-medium mb-2">Uptime SLA</div>
              <div className="text-emerald-400 text-sm">Bank-level reliability</div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <BarChart3 className="h-8 w-8 text-gray-900" />
              </div>
              <div className="text-5xl md:text-6xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors duration-300">40%</div>
              <div className="text-gray-300 text-lg font-medium mb-2">Cost Reduction</div>
              <div className="text-emerald-400 text-sm">Average savings</div>
            </div>
          </div>
          

        </div>
      </section>

      {/* LinkedIn Feed - Hidden for now */}
      {/*
      <section className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Latest from
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent"> LinkedIn</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Stay updated with our latest news, insights, and company updates.
            </p>
            <a 
              href="https://www.linkedin.com/company/nordtek-finland/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors mt-4"
            >
              <Linkedin className="h-5 w-5" />
              Follow us on LinkedIn
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {linkedinPosts.map((post) => (
              <div
                key={post.id}
                className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-emerald-400/50 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full flex items-center justify-center">
                    <span className="text-gray-900 font-bold text-sm">N</span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{post.author}</h3>
                    <p className="text-gray-400 text-sm">{post.timestamp}</p>
                  </div>
                </div>
                <p className="text-gray-300 mb-4 leading-relaxed">{post.content}</p>
                <div className="flex items-center justify-between text-sm text-gray-400">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <span>❤️</span> {post.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <span>💬</span> {post.comments}
                    </span>
                    <span className="flex items-center gap-1">
                      <span>🔄</span> {post.shares}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* CTA Section */}
      <section className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ready to Transform
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent"> Your Enterprise?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join industry leaders who trust Nordtek to streamline their operations and drive growth.
          </p>
          <Link
            to="/contact"
            className="bg-gradient-to-r from-emerald-400 to-teal-500 text-gray-900 px-8 py-4 rounded-lg font-semibold hover:from-emerald-500 hover:to-teal-600 transition-all duration-200 inline-flex items-center space-x-2 shadow-lg"
          >
            <span>Start Your Journey</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;