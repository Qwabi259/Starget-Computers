import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { LOCATIONS } from '../lib/types';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await supabase.from('enquiries').insert({
      name: form.name,
      email: form.email,
      phone: form.phone,
      subject: form.subject,
      message: form.message,
    });
    setSubmitting(false);
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Contact Us</h1>
          <p className="text-gray-500">Get in touch with us for inquiries, orders, and support</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Contact Form */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Send Us a Message</h2>
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-14 h-14 rounded-full bg-success-50 text-success-500 flex items-center justify-center mx-auto mb-4">
                  <Send size={24} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Message Sent!</h3>
                <p className="text-sm text-gray-500 mb-4">We'll get back to you shortly.</p>
                <button onClick={() => setSubmitted(false)} className="btn-primary text-sm">Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Name *</label>
                    <input
                      type="text" required value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Email *</label>
                    <input
                      type="email" required value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Phone</label>
                    <input
                      type="tel" value={form.phone}
                      onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="05XXXXXXXX"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Subject</label>
                    <input
                      type="text" value={form.subject}
                      onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="How can we help?"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Message *</label>
                  <textarea
                    required rows={4} value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                    placeholder="Tell us what you need..."
                  />
                </div>
                <button type="submit" disabled={submitting} className="btn-primary w-full flex items-center justify-center gap-2">
                  <Send size={16} /> {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            {/* Quick actions */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://wa.me/233557610988"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white rounded-xl p-4 text-center hover:shadow-lg transition-shadow"
              >
                <MessageCircle size={24} className="mx-auto mb-2" />
                <div className="font-semibold text-sm">WhatsApp Chat</div>
                <div className="text-xs opacity-80">0557610988</div>
              </a>
              <a
                href="tel:0557610988"
                className="bg-primary-600 text-white rounded-xl p-4 text-center hover:shadow-lg transition-shadow"
              >
                <Phone size={24} className="mx-auto mb-2" />
                <div className="font-semibold text-sm">Call Us</div>
                <div className="text-xs opacity-80">0557610988</div>
              </a>
            </div>

            {/* Info cards */}
            <div className="bg-white border border-gray-100 rounded-xl p-5 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="font-semibold text-sm text-gray-900">Email</div>
                  <a href="mailto:info@stargetgh.com" className="text-sm text-gray-500 hover:text-primary-600">info@stargetgh.com</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
                  <Clock size={18} />
                </div>
                <div>
                  <div className="font-semibold text-sm text-gray-900">Working Hours</div>
                  <div className="text-sm text-gray-500">Mon - Sat: 8:00 AM - 7:00 PM</div>
                </div>
              </div>
            </div>

            {/* Locations */}
            <div className="bg-white border border-gray-100 rounded-xl p-5">
              <h3 className="font-semibold text-sm text-gray-900 mb-3 flex items-center gap-2">
                <MapPin size={16} className="text-primary-600" /> Our Locations
              </h3>
              <div className="space-y-2">
                {LOCATIONS.map(loc => (
                  <div key={loc} className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-2 h-2 rounded-full bg-primary-600 shrink-0" />
                    {loc}
                  </div>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="rounded-xl overflow-hidden border border-gray-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.6!2d-0.17!3d5.63!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzcnNDguMCJOIDDCsDEwJzEyLjAiVw!5e0!3m2!1sen!2sgh!4v1"
                width="100%"
                height="200"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Starget Computers Location"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
