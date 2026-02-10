
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, 
  Footprints, 
  Timer, 
  UserCheck, 
  Map,
  AlertCircle,
  Eye,
  CheckCircle2
} from 'lucide-react';

const Solutions: React.FC = () => {
  const solutions = [
    {
      title: "Footfall → Conversion",
      icon: Footprints,
      problem: "Retailers often guess why sales are down, unable to tell if traffic decreased or if the store failed to convert shoppers.",
      measures: "Walk-ins, passers-by, capture rate, and hourly store occupancy.",
      action: "Optimize staffing and marketing spend based on actual traffic peaks.",
      kpi: "+12-18% conversion improvement",
      imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200",
      accent: "border-brand-cyan"
    },
    {
      title: "Queue & Wait Time",
      icon: Timer,
      problem: "Long queues lead to cart abandonment and poor brand perception, especially in QSR and high-volume retail.",
      measures: "Number of people in queue, average service time, and abandonment count.",
      action: "Trigger real-time alerts to open new registers or assist kitchen staff.",
      kpi: "-35% reduction in abandonment",
      imageUrl: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&q=80&w=1200",
      accent: "border-brand-violet"
    },
    {
      title: "Staff Productivity",
      icon: UserCheck,
      problem: "Inefficient scheduling leads to either overstaffing during lulls or understaffing during peaks.",
      measures: "Staff presence in zones, interaction frequency, and staff-to-customer ratios.",
      action: "Validate shift adherence and training effectiveness automatically.",
      kpi: "+20% operational efficiency",
      imageUrl: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&q=80&w=1200",
      accent: "border-brand-purple"
    },
    {
      title: "Heatmaps & Layout Optimization",
      icon: Map,
      problem: "Merchandise layout is often based on aesthetic intuition rather than actual shopper engagement data.",
      measures: "Zone dwell time, aisle pathing, and interaction hot-spots.",
      action: "Identify 'dead zones' and prime locations for high-margin SKU placement.",
      kpi: "+15% uplift in cross-category sales",
      imageUrl: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&q=80&w=1200",
      accent: "border-brand-magenta"
    }
  ];

  return (
    <div className="bg-white">
      <section className="py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan/10 via-brand-violet/5 to-brand-magenta/10 opacity-60"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl lg:text-7xl font-black text-slate-900 mb-6 leading-tight">
              Outcome-Driven <span className="brand-text-gradient">Intelligence.</span>
            </h1>
            <p className="text-xl text-slate-600 font-medium">
              We don't just provide data; we provide the clarity needed to make decisions that move the needle.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {solutions.map((sol, i) => (
              <div key={i} className={`flex flex-col lg:flex-row gap-12 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="flex-1 space-y-5">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="p-2.5 rounded-xl brand-gradient text-white shadow-lg">
                      <sol.icon size={22} />
                    </div>
                    <div className="px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-[10px] font-black uppercase tracking-widest border border-slate-200">Use Case 0{i+1}</div>
                  </div>
                  <h2 className="text-4xl font-bold text-slate-900">{sol.title}</h2>
                  
                  <div className="space-y-4">
                    <div className="flex gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-slate-300 transition-colors">
                      <div className="mt-1 text-slate-400 shrink-0"><AlertCircle size={20} /></div>
                      <div>
                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-1">The Problem</h4>
                        <p className="text-slate-600 leading-relaxed text-sm font-medium">{sol.problem}</p>
                      </div>
                    </div>
                    
                    <div className={`p-5 bg-white rounded-2xl border-2 ${sol.accent} shadow-md flex gap-4 transition-transform hover:-translate-y-1`}>
                      <div className="text-brand-cyan shrink-0"><Eye size={20} /></div>
                      <div>
                        <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider mb-1">What ProAct AI Measures</h4>
                        <p className="text-slate-700 text-sm font-bold italic">{sol.measures}</p>
                      </div>
                    </div>

                    <div className="flex gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                      <div className="mt-1 text-green-500 shrink-0"><CheckCircle2 size={20} /></div>
                      <div>
                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-1">Action Enabled</h4>
                        <p className="text-slate-600 leading-relaxed text-sm font-medium">{sol.action}</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex items-center gap-6">
                    <div className="text-4xl font-black brand-text-gradient">{sol.kpi}</div>
                    <div className="h-12 w-px bg-slate-200 hidden sm:block"></div>
                    <p className="text-[10px] text-slate-400 uppercase font-black max-w-[150px]">* Avg. 2024 Deployment Benchmark</p>
                  </div>
                </div>
                
                <div className="flex-1 w-full relative">
                  <div className={`absolute inset-0 brand-gradient opacity-20 blur-3xl rounded-full scale-90`}></div>
                  <div className="relative aspect-[16/10] bg-white rounded-[32px] overflow-hidden shadow-2xl border border-slate-100 group">
                    <img 
                      src={sol.imageUrl} 
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105" 
                      alt={sol.title} 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                      <p className="text-white font-bold text-lg">Real-time insight visualization in fashion retail environment.</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900 text-white relative">
        <div className="absolute inset-0 brand-gradient opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6">Ready to solve your operational challenges?</h2>
          <p className="text-slate-400 mb-10 text-lg">Our team is ready to build a custom Vision AI plan for your business.</p>
          <Link to="/contact" className="brand-gradient text-white px-10 py-5 rounded-brand font-black text-xl inline-flex items-center hover:shadow-[0_0_30px_rgba(117,111,247,0.5)] hover:scale-105 transition-all">
            Request Demo / Pilot <ChevronRight className="ml-2 w-6 h-6" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Solutions;
