
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const CaseStudies: React.FC = () => {
  const [filter, setFilter] = useState('All');
  
  const cases = [
    { 
      title: "Luxury Fashion Flagship", 
      industry: "Retail", 
      challenge: "High checkout abandonment", 
      result: "18% Revenue boost", 
      category: "Conversion",
      imageUrl: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=800",
      color: "brand-cyan"
    },
    { 
      title: "National Lifestyle Chain", 
      industry: "Retail", 
      challenge: "Inefficient floor staffing", 
      result: "24% Staff ROI uplift", 
      category: "Staffing",
      imageUrl: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800",
      color: "brand-violet"
    },
    { 
      title: "Global Apparel Giant", 
      industry: "Retail", 
      challenge: "Stock-out invisibility", 
      result: "12% Inventory accuracy", 
      category: "Inventory",
      imageUrl: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&q=80&w=800",
      color: "brand-purple"
    },
    { 
      title: "Premium Boutique Group", 
      industry: "Retail", 
      challenge: "Dead zone optimization", 
      result: "30% Pathing efficiency", 
      category: "Heatmap",
      imageUrl: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?auto=format&fit=crop&q=80&w=800",
      color: "brand-magenta"
    },
    { 
      title: "Department Store Network", 
      industry: "Retail", 
      challenge: "Peak rush queueing", 
      result: "-4min Wait time", 
      category: "Queue",
      imageUrl: "https://images.unsplash.com/photo-1445013166954-df350020d86f?auto=format&fit=crop&q=80&w=800",
      color: "brand-deepMagenta"
    },
    { 
      title: "Footwear Retail Giant", 
      industry: "Retail", 
      challenge: "Display engagement tracking", 
      result: "+40% Interaction rate", 
      category: "Visuals",
      imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800",
      color: "brand-cyan"
    }
  ];

  const categories = ['All', 'Retail', 'QSR'];

  const filteredCases = filter === 'All' 
    ? cases 
    : cases.filter(c => c.industry === filter);

  return (
    <div className="bg-white">
      <section className="py-16 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-violet/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-5xl lg:text-7xl font-black text-slate-900 mb-6">Impact <span className="brand-text-gradient">Catalog.</span></h1>
          <p className="text-xl text-slate-600 max-w-2xl font-medium">Real-world fashion retail deployments. We turn complex video feeds into simple, actionable ROI metrics.</p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-3 mb-10 overflow-x-auto pb-4 no-scrollbar">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-3 rounded-full text-sm font-black transition-all border-2 shadow-sm ${filter === cat ? 'brand-gradient text-white border-transparent' : 'bg-white text-slate-700 border-slate-100 hover:border-slate-300'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCases.map((c, i) => (
              <div key={i} className="group border border-slate-100 rounded-[32px] overflow-hidden hover:shadow-2xl transition-all bg-white relative">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img 
                    src={c.imageUrl} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    alt={c.title} 
                  />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-900 shadow-xl border border-white/20">
                    {c.category}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="text-[10px] font-black text-brand-cyan uppercase tracking-[0.2em] mb-1">{c.industry}</div>
                      <h3 className="text-2xl font-bold text-slate-900 leading-tight">{c.title}</h3>
                    </div>
                  </div>
                  <div className="space-y-4 mb-8">
                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                      <span className="text-[10px] font-black text-slate-400 uppercase block mb-1">Challenge</span>
                      <span className="text-slate-800 font-bold text-sm leading-tight">{c.challenge}</span>
                    </div>
                    <div className="p-3 bg-brand-violet/5 rounded-2xl border border-brand-violet/10">
                      <span className="text-[10px] font-black text-brand-violet uppercase block mb-1">Impact Delivered</span>
                      <span className="text-brand-violet font-black text-xl leading-tight">{c.result}</span>
                    </div>
                  </div>
                  <Link to="/contact" className="w-full inline-block text-center bg-slate-900 text-white py-4 rounded-2xl text-sm font-black hover:brand-gradient transition-all shadow-lg hover:shadow-brand-violet/20">
                    Explore Solution
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="brand-gradient rounded-[40px] p-12 text-center text-white shadow-2xl">
             <h2 className="text-3xl font-black mb-4">See your store through ProAct AI.</h2>
             <p className="text-lg opacity-90 mb-8 max-w-xl mx-auto font-medium">Join the world's most innovative fashion retailers using Vision AI to drive growth.</p>
             <Link to="/contact" className="bg-white text-slate-900 px-10 py-4 rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-xl">
               Request Similar Pilot
             </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudies;
