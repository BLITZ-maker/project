import React from 'react';
import { Link } from 'react-router-dom';
import { Users, BarChart3, Truck, Building, Brain, Shield, TrendingUp, DollarSign, Package, FileText, Settings, Zap, ArrowRight, CheckCircle, Puzzle } from 'lucide-react';

const Solutions = () => {
  const solutions = [
    {
      id: 'sales',
      title: 'Sales Management',
      subtitle: 'Customer Success Platform',
      icon: <Users className="h-8 w-8" />,
      image: '/images/sales.png',
      description: 'Streamline your sales operations with comprehensive CRM capabilities, advanced analytics, and automated workflows that drive revenue growth.',
      features: [
        'Advanced CRM & Lead Management',
        'Sales Pipeline Optimization',
        'Real-time Analytics & Reporting',
        'Automated Quoting & Pricing',
        'Inventory Integration',
        'Sales Force Automation',
        'Marketing Campaign Integration'
      ],
      color: 'from-emerald-400 to-teal-500',
      bgColor: 'bg-gradient-to-br from-emerald-900/20 to-teal-900/20',
      borderColor: 'border-emerald-500/30'
    },
    {
      id: 'finance',
      title: 'Financial Control',
      subtitle: 'Complete Financial Suite',
      icon: <DollarSign className="h-8 w-8" />,
      image: '/images/financial control.png',
      description: 'Take control of your finances with comprehensive accounting, real-time reporting, and intelligent insights that drive better business decisions.',
      features: [
        'Advanced General Ledger',
        'AR/AP Automation',
        'Real-time Profit Analytics',
        'Fixed Asset Management',
        'Comprehensive Reporting Suite',
        'Expense Management',
        'Integrated Payroll System'
      ],
      color: 'from-teal-400 to-emerald-500',
      bgColor: 'bg-gradient-to-br from-teal-900/20 to-emerald-900/20',
      borderColor: 'border-teal-500/30'
    },
    {
      id: 'logistics',
      title: 'Smart Logistics',
      subtitle: 'Supply Chain Intelligence',
      icon: <Truck className="h-8 w-8" />,
      image: '/images/logistics dashboard.png',
      description: 'Optimize your supply chain with AI-powered logistics, real-time tracking, and intelligent routing that reduces costs and improves efficiency.',
      features: [
        'AI-Powered Route Optimization',
        'Real-time Inventory Management',
        'Supply Chain Analytics',
        'Automated Order Processing',
        'Fleet Management System',
        'Advanced Tracking & Monitoring',
        'Predictive Demand Planning'
      ],
      color: 'from-emerald-500 to-teal-600',
      bgColor: 'bg-gradient-to-br from-emerald-900/20 to-teal-900/20',
      borderColor: 'border-emerald-500/30'
    },
    {
      id: 'construction',
      title: 'Construction & Installation',
      subtitle: 'Project Excellence',
      icon: <Building className="h-8 w-8" />,
      image: '/images/construction dashboard.png',
      description: 'Manage complex construction projects with precision using advanced project management tools, resource optimization, and real-time collaboration.',
      features: [
        'Advanced Project Management',
        'Document & Drawing Control',
        'Resource & Material Tracking',
        'Cost-Value Reconciliation',
        'Labor Management & Payroll',
        'Procurement Automation',
        'Real-time Project Analytics'
      ],
      color: 'from-teal-500 to-emerald-600',
      bgColor: 'bg-gradient-to-br from-teal-900/20 to-emerald-900/20',
      borderColor: 'border-teal-500/30'
    },
    {
      id: 'ai',
      title: 'AI Integration',
      subtitle: 'Intelligent Automation',
      icon: <Brain className="h-8 w-8" />,
      image: '/images/AI.png',
      description: 'Leverage cutting-edge artificial intelligence to automate processes, predict trends, and make data-driven decisions across your entire organization.',
      features: [
        'Predictive Analytics & Forecasting',
        'Automated Decision Making',
        'Machine Learning Insights',
        'Natural Language Processing',
        'Intelligent Recommendations',
        'Anomaly Detection',
        'Automated Reporting & Dashboards'
      ],
      color: 'from-emerald-400 to-teal-500',
      bgColor: 'bg-gradient-to-br from-emerald-900/20 to-teal-900/20',
      borderColor: 'border-emerald-500/30'
    },
    {
      id: 'custom',
      title: 'Custom Solutions & Integrations',
      subtitle: 'Tailored for Your Business',
      icon: <Puzzle className="h-8 w-8" />,
      image: '/images/construction dashboard.png',
      description: 'Your business is unique—your software should be too. From custom production trackers to compliance reporting systems or multi-language portals, we design, develop, and integrate solutions that fit your operations perfectly.',
      features: [
        'Bespoke Module Development',
        'Third-Party Integrations',
        'Process Automation',
        'Data Synchronization',
        'Scalable Architecture',
        'Custom Workflows',
        'API Development & Integration'
      ],
      color: 'from-teal-400 to-emerald-500',
      bgColor: 'bg-gradient-to-br from-teal-900/20 to-emerald-900/20',
      borderColor: 'border-teal-500/30'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-gray-950 via-emerald-950 to-gray-950 overflow-hidden">
        <div className="absolute inset-0 bg-gray-900/20 opacity-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
            Comprehensive
            <span className="block bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent"> Business Solutions</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Transform your enterprise with our integrated suite of intelligent solutions. 
            From sales to logistics, powered by AI for tomorrow's enterprise.
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Solutions</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Discover how our integrated modules work together to create a unified ecosystem that drives efficiency and growth.
            </p>
          </div>
          
          <div className="space-y-32">
            {solutions.map((solution, index) => (
              <div key={solution.id} className={`group ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} flex flex-col lg:flex-row items-center gap-16`}>
                {/* Content Side */}
                <div className="flex-1 space-y-8">
                  <div className="space-y-4">
                    <div className={`inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r ${solution.color} bg-opacity-10 border border-opacity-20 ${solution.borderColor} text-sm font-medium`}>
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${solution.color} mr-2`}></div>
                      {solution.subtitle}
                    </div>
                    <h3 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                      {solution.title}
                    </h3>
                    <p className="text-xl text-gray-300 leading-relaxed max-w-2xl">
                      {solution.description}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {solution.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start space-x-3 group/feature">
                        <CheckCircle className="h-5 w-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-300 group-hover/feature:text-white transition-colors">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex items-center space-x-4 pt-4">
                    <button className={`inline-flex items-center px-6 py-3 rounded-lg bg-gradient-to-r ${solution.color} text-white font-semibold hover:shadow-lg hover:shadow-opacity-25 transition-all duration-300 group/btn`}>
                      Learn More
                      <ArrowRight className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                    <Link
                      to="/request-demo"
                      className="inline-flex items-center px-6 py-3 rounded-lg border border-gray-600 text-gray-300 font-semibold hover:border-emerald-500 hover:text-emerald-400 transition-all duration-300"
                    >
                      Request Demo
                    </Link>
                  </div>
                </div>
                
                {/* Image Side */}
                <div className="flex-1">
                  <div className={`relative group-hover:scale-105 transition-transform duration-500 ${solution.bgColor} border ${solution.borderColor} rounded-2xl p-8 backdrop-blur-sm`}>
                    <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-2xl">
                      <img 
                        src={solution.image} 
                        alt={solution.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    <div className={`absolute -top-4 -right-4 w-16 h-16 rounded-full bg-gradient-to-r ${solution.color} flex items-center justify-center shadow-lg`}>
                      {solution.icon}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-24 bg-gradient-to-r from-emerald-900/50 to-teal-900/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-gray-900/20 opacity-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Unified <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Ecosystem</span>
          </h2>
          <p className="text-xl text-gray-300 mb-16 max-w-3xl mx-auto">
            All modules are designed to work together, creating a unified ecosystem that eliminates data silos and streamlines your entire operation.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 hover:border-emerald-400/50 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Real-time Sync</h3>
              <p className="text-gray-400">Data flows seamlessly between modules, ensuring consistency and accuracy across your entire organization.</p>
            </div>
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 hover:border-emerald-400/50 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Settings className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Unified Dashboard</h3>
              <p className="text-gray-400">Monitor all aspects of your business from a single, comprehensive dashboard with customizable views.</p>
            </div>
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 hover:border-emerald-400/50 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Cross-module Analytics</h3>
              <p className="text-gray-400">Gain insights that span across departments, revealing opportunities for optimization and growth.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Solutions;