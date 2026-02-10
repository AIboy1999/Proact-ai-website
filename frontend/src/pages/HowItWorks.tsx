
import React from 'react';
import { Shield, Cloud, Server, Cpu, Link as LinkIcon, Calendar } from 'lucide-react';

const HowItWorks: React.FC = () => {
  return (
    <div className="bg-white">
      <section className="py-20 lg:py-32 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6">
              Low Friction. <span className="brand-text-gradient">High Security.</span>
            </h1>
            <p className="text-xl text-slate-500">
              ProAct AI is designed to layer on top of your existing infrastructure, providing intelligence without the heavy lifting.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-16">Flexible Deployment Models</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Cloud, title: "Cloud", desc: "Fastest deployment. Streams secure low-res snippets to our cloud engine for analysis. Minimal setup." },
              { icon: Server, title: "On-Prem", desc: "For high-security requirements. Processes all video locally within your network. No video leaves the site." },
              { icon: Cpu, title: "Edge", desc: "Hybrid model. Uses small edge-compute devices to process data locally and send only metadata to the dashboard." }
            ].map((d, i) => (
              <div key={i} className="p-8 border border-slate-100 rounded-brand bg-slate-50">
                <d.icon className="w-10 h-10 text-brand-violet mb-6" />
                <h3 className="text-xl font-bold text-slate-900 mb-4">{d.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Security & Integrity</h2>
            <div className="space-y-6">
              {[
                { icon: Shield, title: "Compliance Ready", desc: "Built with privacy-first principles. Face blurring and metadata-only retention available." },
                { icon: LinkIcon, title: "Hardware Agnostic", desc: "Integrates with 95% of existing CCTV/NVR brands via ONVIF and RTSP protocols." },
                { icon: Server, title: "Data Residency", desc: "Complete control over where your data lives and how long it is stored." }
              ].map((s, i) => (
                <div key={i} className="flex">
                  <div className="flex-shrink-0 mt-1">
                    <s.icon className="w-6 h-6 text-brand-cyan" />
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-slate-900">{s.title}</h4>
                    <p className="text-sm text-slate-500">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-900 rounded-2xl p-8 text-white shadow-2xl">
            <h3 className="text-xl font-bold mb-6 flex items-center"><Calendar className="mr-3" /> Implementation Timeline</h3>
            <div className="space-y-8">
              <div className="relative pl-8 border-l-2 border-slate-700">
                <div className="absolute top-0 -left-[9px] w-4 h-4 rounded-full bg-brand-cyan"></div>
                <h4 className="font-bold">Week 1: Connectivity</h4>
                <p className="text-sm text-slate-400">Secure connection to NVRs. Camera calibration and zone definition.</p>
              </div>
              <div className="relative pl-8 border-l-2 border-slate-700">
                <div className="absolute top-0 -left-[9px] w-4 h-4 rounded-full bg-brand-violet"></div>
                <h4 className="font-bold">Week 2: Baselines</h4>
                <p className="text-sm text-slate-400">Initial data collection to establish operational benchmarks and staff patterns.</p>
              </div>
              <div className="relative pl-8 border-l-2 border-slate-700">
                <div className="absolute top-0 -left-[9px] w-4 h-4 rounded-full bg-brand-magenta"></div>
                <h4 className="font-bold">Week 3: Insights</h4>
                <p className="text-sm text-slate-400">Full dashboard access. Alert systems live. First weekly optimization report.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;
