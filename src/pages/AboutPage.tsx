import { Link } from 'react-router-dom';
import { MapPin, Users, Award, TrendingUp, Heart, ArrowRight, Star, Zap } from 'lucide-react';
import { LOCATIONS } from '../lib/types';

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Hero */}
        <div className="gradient-dark rounded-2xl p-8 md:p-12 mb-10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-400 rounded-full blur-3xl" />
          </div>
          <div className="relative z-10 text-center">
            <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">S</div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">About Starget Computers</h1>
            <p className="text-gray-300 max-w-2xl mx-auto">Ghana's trusted marketplace for computers and accessories. We sell, buy, swap, and repair with integrity and professionalism.</p>
          </div>
        </div>

        {/* Mission */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white border border-gray-100 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              At Starget Computers & Accessories, we're committed to providing Ghanaians with quality tech products at affordable prices. Whether you're a student, professional, or business, we have the right solution for you. Our Sell | Buy | Swap | Repair model ensures everyone can access the technology they need.
            </p>
          </div>
          <div className="bg-white border border-gray-100 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Why Choose Us?</h2>
            <ul className="space-y-2">
              {[
                'Quality products with warranty',
                'Competitive prices and swap deals',
                'Professional repair services',
                'Multiple locations for convenience',
                'WhatsApp support for quick response',
                'Trusted by 2,000+ customers',
              ].map(item => (
                <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                  <Star size={14} className="text-primary-600 fill-primary-600 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { icon: <Users size={24} />, value: '2K+', label: 'Happy Customers' },
            { icon: <Award size={24} />, value: '500+', label: 'Products Sold' },
            { icon: <TrendingUp size={24} />, value: '4', label: 'Locations' },
            { icon: <Heart size={24} />, value: '99%', label: 'Satisfaction Rate' },
          ].map(stat => (
            <div key={stat.label} className="bg-white border border-gray-100 rounded-xl p-5 text-center card-hover">
              <div className="w-12 h-12 mx-auto rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-3">{stat.icon}</div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Services */}
        <div className="bg-gray-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">What We Do</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Sell', desc: 'Quality laptops, iPhones, desktops, and accessories at competitive prices.', icon: <Zap size={24} /> },
              { title: 'Buy', desc: 'We buy your used devices at fair prices. Get instant cash for your tech.', icon: <TrendingUp size={24} /> },
              { title: 'Swap', desc: 'Trade in your old device for an upgrade. Flexible swap deals available.', icon: <ArrowRight size={24} /> },
              { title: 'Repair', desc: 'Professional repair services with warranty. Fast turnaround guaranteed.', icon: <Award size={24} /> },
            ].map(s => (
              <div key={s.title} className="bg-white rounded-xl p-5 text-center card-hover">
                <div className="w-12 h-12 mx-auto rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-3">{s.icon}</div>
                <h3 className="font-bold text-gray-900 mb-1">{s.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Locations */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Visit Us</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LOCATIONS.map((loc, i) => (
              <div key={loc} className="bg-white border border-gray-100 rounded-xl p-5 card-hover animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="w-10 h-10 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center mb-3">
                  <MapPin size={18} />
                </div>
                <p className="text-sm font-medium text-gray-900">{loc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="gradient-primary rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Ready to Get Started?</h2>
          <p className="text-primary-100 mb-6">Whether you're buying, selling, swapping, or repairing - we're here for you.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/shop" className="bg-white text-primary-600 font-semibold py-2.5 px-6 rounded-lg hover:bg-gray-50 transition-colors">
              Browse Products
            </Link>
            <Link to="/contact" className="bg-primary-800 text-white font-semibold py-2.5 px-6 rounded-lg hover:bg-primary-900 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
