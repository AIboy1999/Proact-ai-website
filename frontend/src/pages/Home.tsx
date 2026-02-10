
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BarChart3, 
  Users, 
  Clock, 
  LayoutDashboard, 
  ShieldCheck, 
  Zap, 
  TrendingUp, 
  ChevronRight, 
  Play,
  EyeOff,
  Database,
  Construction,
  ClipboardList,
  Footprints,
  Timer,
  ListOrdered,
  Map,
  UserCheck,
  BellRing
} from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="space-y-0">
      {/* 1) Hero */}
      <section className="relative overflow-hidden bg-white py-8 lg:py-16">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-brand-cyan/15 via-brand-violet/10 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-6 relative z-10">
            <div className="flex flex-wrap gap-2">
              <span className="bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full text-xs font-bold border border-slate-200 shadow-sm">Works with existing cameras</span>
              <span className="bg-brand-violet/10 text-brand-violet px-3 py-1.5 rounded-full text-xs font-bold border border-brand-violet/20 shadow-sm">Deploy in 1 day</span>
              <span className="bg-brand-cyan/15 text-brand-cyan px-3 py-1.5 rounded-full text-xs font-bold border border-brand-cyan/20 shadow-sm">Retail + QSR</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-[1.05]">
              Turn existing CCTV into real-time <span className="brand-text-gradient">retail intelligence.</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-lg leading-relaxed font-semibold">
              Footfall, dwell time, queues, staff activity, and hotspots — across every store.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link to="/contact" className="brand-gradient text-white px-8 py-4 rounded-brand font-black text-lg hover:shadow-[0_20px_40px_-10px_rgba(117,111,247,0.5)] hover:scale-105 transition-all">
                Request Demo / Pilot
              </Link>
              <button className="bg-white border-2 border-slate-100 text-slate-700 px-6 py-4 rounded-brand font-bold text-lg flex items-center hover:bg-slate-50 transition-all shadow-md">
                <Play className="w-5 h-5 mr-2 fill-brand-violet text-brand-violet" /> Watch Overview
              </button>
            </div>
          </div>
          
          <div className="lg:col-span-7 relative">
            <div className="absolute -inset-10 bg-gradient-to-tr from-brand-cyan/30 to-brand-magenta/30 rounded-full blur-[100px] opacity-40 animate-pulse"></div>
            <div className="relative z-10 group">
              <div className="aspect-video w-full rounded-[32px] overflow-hidden shadow-[0_32px_64px_-16px_rgba(117,111,247,0.4)] border-8 border-white bg-slate-900 relative">
                <iframe 
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/Xd_pKtmoxWU?autoplay=1&mute=1&loop=1&playlist=Xd_pKtmoxWU&rel=0" 
                  title="ProAct AI Product Demo"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                ></iframe>
              </div>
              
              <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-2xl shadow-2xl border border-slate-100 flex items-center gap-3 hidden md:flex">
                <div className="w-10 h-10 brand-gradient rounded-xl flex items-center justify-center text-white">
                  <BarChart3 size={20} />
                </div>
                <div>
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Live Feed</p>
                  <p className="text-base font-black text-slate-900">+24% Conversion</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2) Trust Strip */}
      <section className="bg-slate-50 py-6 border-y border-slate-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-cyan/10 via-brand-violet/5 to-brand-magenta/10 opacity-40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 items-center justify-items-center">
            <div className="text-center group">
              <span className="text-3xl md:text-4xl font-black text-slate-900 block group-hover:brand-text-gradient transition-all">500+</span>
              <span className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">Retail Stores</span>
            </div>
            <div className="text-center group">
              <span className="text-3xl md:text-4xl font-black text-slate-900 block group-hover:brand-text-gradient transition-all">12,000+</span>
              <span className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">Connected Cameras</span>
            </div>
            <div className="text-center group">
              <span className="text-3xl md:text-4xl font-black text-slate-900 block group-hover:brand-text-gradient transition-all">45</span>
              <span className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">Major Cities</span>
            </div>
            <div className="text-center group">
              <span className="text-3xl md:text-4xl font-black text-slate-900 block group-hover:brand-text-gradient transition-all">24/7</span>
              <span className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">Monitoring</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3) The Problem */}
      <section className="py-12 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <h2 className="text-4xl font-black text-slate-900 mb-2 border-l-8 border-brand-violet pl-6">The Visibility Gap</h2>
            <p className="text-xl text-slate-600 font-semibold italic">Standard recording is no longer enough for competitive operations.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "Passive Monitoring", desc: "Cameras record everything but inform nothing. You only see incidents after they happen.", icon: EyeOff, color: "brand-cyan" },
              { title: "Invisible Behavior", desc: "POS shows what was billed, but doesn't track browsing patterns or lost opportunities.", icon: Database, color: "brand-violet" },
              { title: "Operational Blindness", desc: "Queues, staffing gaps, and conversion leaks remain hidden from headquarters.", icon: Construction, color: "brand-magenta" },
              { title: "Auditing Friction", desc: "Manual store audits are slow, expensive, and based on gut feeling, not data.", icon: ClipboardList, color: "brand-deepMagenta" }
            ].map((p, i) => (
              <div key={i} className="p-6 bg-slate-50 rounded-[24px] border border-slate-100 hover:border-brand-violet transition-all group hover:shadow-xl">
                <div className={`w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center mb-4 text-slate-400 group-hover:text-white group-hover:brand-gradient transition-all shadow-sm`}>
                  <p.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black text-slate-900 mb-2">{p.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4) Outcomes */}
      <section className="py-12 bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-violet/20 via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-4xl font-black text-white mb-2">Business Value Delivered</h2>
            <p className="text-slate-400 text-lg font-medium">Transforming standard surveillance into a measurable competitive advantage.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: TrendingUp, title: "Increase Conversion", improves: "Identifies missed traffic and non-buyers.", how: "Actionable heatmaps and zone conversion metrics." },
              { icon: Clock, title: "Reduce Queues & Wait Time", improves: "Eliminates checkout friction and drop-outs.", how: "Real-time alerts triggered by queue length thresholds." },
              { icon: Users, title: "Improve Staff Productivity", improves: "Aligns staffing schedules with actual traffic peaks.", how: "Automated staff presence and interaction reports." },
              { icon: LayoutDashboard, title: "Optimize Layout & Merchandising", improves: "Validates floor designs and display performance.", how: "Dwell time analysis per SKU and aisle engagement." }
            ].map((o, i) => (
              <div key={i} className="flex bg-slate-800/40 backdrop-blur-md p-6 rounded-[24px] border border-white/5 hover:border-brand-cyan/30 transition-all group">
                <div className="flex-shrink-0 w-14 h-14 brand-gradient rounded-xl flex items-center justify-center text-white mr-5 shadow-2xl group-hover:scale-110 transition-transform">
                  <o.icon size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-white mb-1">{o.title}</h3>
                  <p className="text-[10px] text-brand-cyan font-black mb-1 uppercase tracking-widest">Impact: {o.improves}</p>
                  <p className="text-slate-400 leading-relaxed text-sm font-medium">Method: {o.how}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5) Modules */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <h2 className="text-4xl font-black text-slate-900 mb-1">The Intelligence Stack</h2>
              <p className="text-slate-600 font-semibold">Modular components designed for immediate operational ROI.</p>
            </div>
            <Link to="/solutions" className="bg-slate-900 text-white font-black px-6 py-3 rounded-full flex items-center hover:brand-gradient transition-all shadow-lg text-sm">
              Explore All Modules <ChevronRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "Footfall Analytics", icon: Footprints, color: "from-brand-cyan to-brand-violet" },
              { name: "Dwell Time & Engagement", icon: Timer, color: "from-brand-violet to-brand-purple" },
              { name: "Queue & Wait Time", icon: ListOrdered, color: "from-brand-purple to-brand-magenta" },
              { name: "Heatmaps / Hotspots", icon: Map, color: "from-brand-magenta to-brand-deepMagenta" },
              { name: "Staff Presence & Activity", icon: UserCheck, color: "from-brand-deepMagenta to-brand-cyan" },
              { name: "Alerts + Custom Reports", icon: BellRing, color: "from-brand-cyan to-brand-magenta" }
            ].map((m, i) => (
              <div key={i} className="p-8 border border-slate-100 rounded-[24px] bg-slate-50 hover:shadow-xl hover:bg-white transition-all flex flex-col items-center text-center group">
                <div className={`w-14 h-14 rounded-[16px] bg-gradient-to-br ${m.color} flex items-center justify-center mb-4 text-white shadow-xl group-hover:scale-110 transition-transform`}>
                   <m.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black text-slate-900 mb-2">{m.name}</h3>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">High-precision measurements delivered via Secure API or Interactive Dashboard.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10) Final CTA Banner */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="brand-gradient rounded-[40px] p-10 md:p-16 text-center text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-full bg-black/10"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">Scale Vision AI in <br/> a Single Day.</h2>
              <p className="text-lg md:text-xl opacity-95 mb-10 max-w-2xl mx-auto font-semibold">Leverage your existing infrastructure. Zero operational downtime. <br/> Start seeing the invisible metrics today.</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/contact" className="bg-white text-slate-900 px-10 py-4 rounded-2xl font-black text-xl hover:shadow-2xl hover:scale-105 transition-all">
                  Request Demo
                </Link>
                <Link to="/contact" className="bg-transparent backdrop-blur-md text-white border-2 border-white/40 px-10 py-4 rounded-2xl font-black text-xl hover:bg-white/10 transition-all">
                  Contact Sales
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
