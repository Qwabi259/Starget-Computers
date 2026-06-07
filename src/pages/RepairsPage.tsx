import { useState } from 'react';
import { Laptop, Smartphone, Cpu, Monitor, HardDrive, Wrench, MessageCircle, Shield, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import { SERVICES, WHATSAPP_NUMBER } from '../lib/types';
import { supabase } from '../lib/supabase';

const iconMap: Record<string, React.ReactNode> = {
  'Laptop': <Laptop size={32} />,
  'Smartphone': <Smartphone size={32} />,
  'Cpu': <Cpu size={32} />,
  'Monitor': <Monitor size={32} />,
  'HardDrive': <HardDrive size={32} />,
};

export default function RepairsPage() {
  const [form, setForm] = useState({ name: '', phone: '', device: '', issue: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await supabase.from('enquiries').insert({
      name: form.name,
      email: `${form.phone}@repair.starget`,
      phone: form.phone,
      subject: `Repair Request: ${form.device}`,
      message: form.issue,
    });
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Hero */}
        <div className="gradient-dark rounded-2xl p-8 md:p-12 mb-10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 right-10 w-64 h-64 bg-primary-400 rounded-full blur-3xl" />
          </div>
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-primary-500/20 text-primary-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
              <Wrench size={12} /> Professional Repair Services
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Device Repair Services</h1>
            <p className="text-gray-300 max-w-lg">Fast, reliable repair for laptops, phones, and more. OEM parts, expert technicians, and warranty on all repairs.</p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {SERVICES.map((service, i) => (
            <div key={service.name} className="bg-white border border-gray-100 rounded-xl p-6 card-hover animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="w-14 h-14 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-4">
                {iconMap[service.icon] || <Wrench size={32} />}
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{service.name}</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">{service.desc}</p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello Starget Computers, I need ${service.name} service.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all"
              >
                Request Service <ArrowRight size={14} />
              </a>
            </div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="bg-gray-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Why Choose Starget Repairs?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Shield size={24} />, title: 'Warranty', desc: 'All repairs come with warranty' },
              { icon: <Clock size={24} />, title: 'Fast Turnaround', desc: 'Most repairs done same day' },
              { icon: <CheckCircle size={24} />, title: 'OEM Parts', desc: 'Original quality parts only' },
              { icon: <Wrench size={24} />, title: 'Expert Techs', desc: 'Certified professionals' },
            ].map(item => (
              <div key={item.title} className="text-center">
                <div className="w-12 h-12 mx-auto rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-3">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-sm text-gray-900">{item.title}</h3>
                <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Repair Request Form */}
        <div className="max-w-xl mx-auto">
          <div className="bg-white border border-gray-100 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4 text-center">Request a Repair</h2>
            {submitted ? (
              <div className="text-center py-6">
                <CheckCircle size={40} className="mx-auto text-success-500 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Request Submitted!</h3>
                <p className="text-sm text-gray-500 mb-4">We'll contact you shortly to discuss the repair.</p>
                <div className="flex gap-3 justify-center">
                  <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-sm flex items-center gap-2">
                    <MessageCircle size={16} /> WhatsApp Us
                  </a>
                  <button onClick={() => setSubmitted(false)} className="btn-secondary text-sm">New Request</button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Your Name *</label>
                    <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" placeholder="Full name" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Phone Number *</label>
                    <input required value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" placeholder="05XXXXXXXX" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Device Type *</label>
                  <select required value={form.device} onChange={e => setForm(f => ({ ...f, device: e.target.value }))} className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                    <option value="">Select device</option>
                    <option>Laptop</option>
                    <option>iPhone</option>
                    <option>Android Phone</option>
                    <option>Desktop Computer</option>
                    <option>Tablet</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Describe the Issue *</label>
                  <textarea required rows={3} value={form.issue} onChange={e => setForm(f => ({ ...f, issue: e.target.value }))} className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none" placeholder="What's wrong with your device?" />
                </div>
                <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                  Submit Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
