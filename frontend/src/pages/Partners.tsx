
import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, Globe, Zap, CheckCircle2 } from 'lucide-react';

const Partners: React.FC = () => {
  return (
    <div className="bg-white">
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 brand-gradient opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">Build the <span className="brand-text-gradient">Future of Retail</span> Together.</h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">We partner with POS providers, ERP vendors, and System Integrators to bring Vision AI to physical commerce globally.</p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold mb-12">Why Partner with Us?</h2>
              <div className="space-y-8">
                {[
                  { icon: Layers, title: "API-First Integration", desc: "Easily embed our metrics into your existing software dashboards." },
                  { icon: Globe, title: "Co-Selling Support", desc: "Get access to our sales collateral, lead sharing, and demo support." },
                  { icon: Zap, title: "Rapid ROI", desc: "Proven impact that justifies your software or hardware renewal costs." }
                ].map((p, i) => (
                  <div key={i} className="flex">
                    <div className="flex-shrink-0 w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-brand-violet mr-4 border border-slate-100">
                      <p.icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{p.title}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-slate-50 p-10 rounded-[32px] border border-slate-100">
              <h3 className="text-2xl font-bold mb-8">Partner Journey</h3>
              <div className="space-y-12">
                {[
                  { step: "01", title: "Integrate", desc: "Connect via API or Webhooks to start ingesting Vision AI metadata." },
                  { step: "02", title: "Co-Sell", desc: "Identify key accounts for joint pilots and demonstration of value." },
                  { step: "03", title: "Scale", desc: "Roll out to the enterprise fleet with priority tiered support." }
                ].map((s, i) => (
                  <div key={i} className="flex items-start">
                    <div className="text-3xl font-black text-slate-200 mr-6 mt-1">{s.step}</div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">{s.title}</h4>
                      <p className="text-slate-500 text-sm">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-brand-cyan/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-white p-12 rounded-[24px] shadow-sm border border-slate-100">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Inquire About Our Partner Program</h2>
          <p className="text-slate-500 mb-10 italic">"Adding Vision AI to our ERP stack reduced our customer churn by 12% in the first year." — Managing Director, Enterprise POS Vendor</p>
          <div className="flex justify-center gap-4">
            <Link to="/contact" className="brand-gradient text-white px-8 py-4 rounded-brand font-bold">Apply to Partner</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Partners;
