
import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-white px-4">
        <div className="text-center max-w-md animate-in fade-in zoom-in duration-500">
          <div className="w-20 h-20 brand-gradient rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-brand-violet/20">
            <CheckCircle2 size={40} className="text-white" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Request Received.</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Thank you for your interest in ProAct AI. Our solutions expert will reach out to you within <span className="font-bold text-slate-900">1 business day</span> to schedule your personal walkthrough.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="text-brand-violet font-bold hover:underline"
          >
            Submit another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <section className="py-20 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6">Ready to See the <span className="brand-text-gradient">Invisible?</span></h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">Fill in the details below to request a personalized demo or pilot program for your stores.</p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 md:p-12 rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
                <input required type="text" placeholder="John Doe" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-brand focus:outline-none focus:border-brand-violet transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Work Email</label>
                <input required type="email" placeholder="john@company.com" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-brand focus:outline-none focus:border-brand-violet transition-colors" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Company Name</label>
                <input required type="text" placeholder="Acme Retail" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-brand focus:outline-none focus:border-brand-violet transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Role</label>
                <input required type="text" placeholder="Head of Operations" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-brand focus:outline-none focus:border-brand-violet transition-colors" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Industry</label>
                <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-brand focus:outline-none focus:border-brand-violet transition-colors">
                  <option>Retail</option>
                  <option>Quick Service Restaurant (QSR)</option>
                  <option>Malls / Physical Spaces</option>
                  <option>Partner Inquiry</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Number of Stores</label>
                <input type="text" placeholder="e.g. 50-100" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-brand focus:outline-none focus:border-brand-violet transition-colors" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Primary Goal / Challenge</label>
              <textarea rows={4} placeholder="Tell us what you're trying to solve..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-brand focus:outline-none focus:border-brand-violet transition-colors"></textarea>
            </div>

            <button type="submit" className="w-full brand-gradient text-white py-4 rounded-brand font-bold text-lg flex items-center justify-center hover:shadow-xl transition-all">
              <Send className="w-5 h-5 mr-2" /> Request Demo / Pilot
            </button>
            <p className="text-center text-xs text-slate-400 italic">By clicking request, you agree to our privacy policy and terms.</p>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;
