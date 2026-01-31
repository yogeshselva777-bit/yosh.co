
import React, { useState } from 'react';
import { CONTACT_INFO } from '../constants';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-20">
      <div className="flex flex-col lg:flex-row gap-20">
        {/* Info */}
        <div className="lg:w-1/3 space-y-12">
          <div className="space-y-4">
            <h1 className="text-6xl font-sporty uppercase">Hit Us <span className="red-text">Up</span></h1>
            <p className="text-gray-500 font-bold uppercase tracking-widest">Questions? Collabs? Feedback? We're listening.</p>
          </div>

          <div className="space-y-8">
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-widest text-yellow-500">Address</h4>
              <p className="text-xl font-sporty text-gray-800">{CONTACT_INFO.address}</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-widest text-yellow-500">Contact Details</h4>
              <p className="text-xl font-sporty text-gray-800">{CONTACT_INFO.phone}</p>
              <p className="text-xl font-sporty text-gray-800 underline">{CONTACT_INFO.email}</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-widest text-yellow-500">Support Hours</h4>
              <p className="text-xl font-sporty text-gray-800">Mon - Sat: 10AM - 8PM IST</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:w-2/3">
          {submitted ? (
            <div className="bg-black text-white p-20 text-center space-y-6">
               <h2 className="text-5xl font-sporty uppercase">Message Received!</h2>
               <p className="text-gray-400 font-bold uppercase tracking-widest">We'll get back to you within 24 hours.</p>
               <button onClick={() => setSubmitted(false)} className="text-yellow-500 font-bold uppercase tracking-widest underline">Send another one</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8 bg-gray-50 p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Name</label>
                  <input required className="w-full border-b-2 border-gray-200 bg-transparent py-4 focus:border-black outline-none transition-colors" placeholder="Yogesh Selva" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Subject</label>
                  <select className="w-full border-b-2 border-gray-200 bg-transparent py-4 focus:border-black outline-none transition-colors">
                    <option>General Inquiry</option>
                    <option>Order Support</option>
                    <option>Bulk/B2B Inquiry</option>
                    <option>Collaborations</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Email Address</label>
                <input required type="email" className="w-full border-b-2 border-gray-200 bg-transparent py-4 focus:border-black outline-none transition-colors" placeholder="your@email.com" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Message</label>
                <textarea required rows={4} className="w-full border-b-2 border-gray-200 bg-transparent py-4 focus:border-black outline-none transition-colors resize-none" placeholder="What's on your mind?"></textarea>
              </div>
              <button className="bg-black text-white px-12 py-5 font-bold uppercase tracking-widest hover:bg-yellow-500 hover:text-black transition-all">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
