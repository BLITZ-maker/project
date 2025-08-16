import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Star, Zap, Crown } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      price: '$299',
      period: 'per user/month',
      description: 'Perfect for small businesses getting started with ERP',
      icon: <Zap className="h-8 w-8" />,
      features: [
        'Sales Management',
        'Basic Financial Control',
        'Standard Support',
        'Up to 50 users',
        'Basic reporting',
        'Email integration',
        'Mobile access'
      ],
      popular: false,
      color: 'from-blue-400 to-blue-600'
    },
    {
      name: 'Professional',
      price: '$599',
      period: 'per user/month',
      description: 'Comprehensive solution for growing enterprises',
      icon: <Star className="h-8 w-8" />,
      features: [
        'All Starter features',
        'Smart Logistics',
        'Advanced Analytics',
        'AI Integration (Basic)',
        'Up to 250 users',
        'Priority support',
        'Custom integrations',
        'Advanced reporting',
        'API access'
      ],
      popular: true,
      color: 'from-amber-400 to-orange-500'
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'tailored pricing',
      description: 'Full-scale solution for large organizations',
      icon: <Crown className="h-8 w-8" />,
      features: [
        'All Professional features',
        'Construction & Installation',
        'Full AI Suite',
        'Unlimited users',
        'White-label options',
        'Dedicated support team',
        'Custom development',
        'On-premise deployment',
        'Advanced security',
        'SLA guarantee'
      ],
      popular: false,
      color: 'from-purple-400 to-purple-600'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-gray-950 via-emerald-950 to-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Transparent
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent"> Pricing</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Choose the perfect plan for your organization. Scale seamlessly as you grow, 
            with no hidden fees or surprise charges.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-gray-800/50 backdrop-blur-sm border ${
                  plan.popular 
                    ? 'border-emerald-400 ring-2 ring-emerald-400/20' 
                    : 'border-gray-700 hover:border-emerald-400/50'
                } rounded-xl p-8 transition-all duration-300 ${
                  plan.popular ? 'transform scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-emerald-400 to-teal-500 text-gray-900 px-4 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${plan.color} text-white mb-6`}>
                  {plan.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 mb-6">{plan.description}</p>
                
                <div className="mb-6">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-400 ml-2">{plan.period}</span>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <Check className="h-5 w-5 text-green-400 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link
                  to="/request-demo"
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-emerald-400 to-teal-500 text-gray-900 hover:from-emerald-500 hover:to-teal-600'
                      : 'bg-gray-700 text-white hover:bg-gray-600'
                  }`}
                >
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-24 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Feature
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent"> Comparison</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Compare features across all plans to find the perfect fit for your organization.
            </p>
          </div>

          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="pb-4 text-white font-semibold">Features</th>
                  <th className="pb-4 text-center text-white font-semibold">Starter</th>
                  <th className="pb-4 text-center text-white font-semibold">Professional</th>
                  <th className="pb-4 text-center text-white font-semibold">Enterprise</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                <tr className="border-b border-gray-700">
                  <td className="py-4">Sales Management</td>
                  <td className="py-4 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                  <td className="py-4 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                  <td className="py-4 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="py-4">Financial Control</td>
                  <td className="py-4 text-center">Basic</td>
                  <td className="py-4 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                  <td className="py-4 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="py-4">Smart Logistics</td>
                  <td className="py-4 text-center">-</td>
                  <td className="py-4 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                  <td className="py-4 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="py-4">Construction & Installation</td>
                  <td className="py-4 text-center">-</td>
                  <td className="py-4 text-center">-</td>
                  <td className="py-4 text-center"><Check className="h-5 w-5 text-green-400 mx-auto" /></td>
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="py-4">AI Integration</td>
                  <td className="py-4 text-center">-</td>
                  <td className="py-4 text-center">Basic</td>
                  <td className="py-4 text-center">Full Suite</td>
                </tr>
                <tr>
                  <td className="py-4">24/7 Support</td>
                  <td className="py-4 text-center">Email</td>
                  <td className="py-4 text-center">Priority</td>
                  <td className="py-4 text-center">Dedicated Team</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-emerald-900 to-teal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Get
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent"> Started?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of businesses that trust Nordtek to streamline their operations and drive growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/request-demo"
              className="bg-gradient-to-r from-emerald-400 to-teal-500 text-gray-900 px-8 py-4 rounded-lg font-semibold hover:from-emerald-500 hover:to-teal-600 transition-all duration-200"
            >
              Start Free Trial
            </Link>
            <Link
              to="/request-demo"
              className="border-2 border-emerald-400 text-emerald-400 px-8 py-4 rounded-lg font-semibold hover:bg-emerald-400 hover:text-gray-900 transition-all duration-200"
            >
              Schedule Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;