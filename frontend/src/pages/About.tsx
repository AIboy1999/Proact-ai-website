
import React from 'react';
import { 
  ShieldCheck, 
  Globe, 
  Rocket, 
  Lock 
} from 'lucide-react';

const About: React.FC = () => {
  const team = [
    {
      name: "Adarsh Jain",
      role: "Co-Founder, CEO",
      university: "IIT BHU (Electrical)",
      bio: [
        "20+ yrs of building & scaling tech products",
        "Led B2B sales at HT, Thirdwatch AI (aqrd by Razorpay), Octro"
      ],
      imageUrl: "https://lh3.googleusercontent.com/d/1nJogn20BoSo6mWX9jKNy-G58ykXVJVrP",
      logos: ["IIT BHU", "Hindustan Times", "Octro"]
    },
    {
      name: "Piyush Shandilya",
      role: "Co-Founder, CTO",
      university: "IIT Bombay (Electrical)",
      bio: [
        "16+ yrs of tech leadership at HDFC ERGO, Octro, Yatra"
      ],
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400",
      logos: ["IIT Bombay", "HDFC ERGO", "Yatra"]
    },
    {
      name: "Tushar Gupta",
      role: "Co-Founder",
      university: "NSUT (CS)",
      bio: [
        "Data Scientist at Octro",
        "10X Coder (Hardware + Software)"
      ],
      imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400&h=400",
      logos: ["NSUT", "Octro"]
    }
  ];

  return (
    <div className="bg-white">
      {/* Mission Section */}
      <section className="py-12 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-violet/10 text-brand-violet text-[10px] font-black uppercase tracking-widest mb-4 border border-brand-violet/20">Our Mission</div>
          <h1 className="text-5xl lg:text-7xl font-black text-slate-900 mb-4 max-w-4xl mx-auto leading-tight">
            The Vision AI layer for <span className="brand-text-gradient">Physical Business.</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto font-medium">
            We are building the intelligence stack that turns standard video streams into real-time operational metrics for the world's leading retailers.
          </p>
        </div>
      </section>

      {/* Why Section */}
      <section className="py-8 border-y border-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
             <h2 className="text-4xl font-black mb-2 text-slate-900 border-l-8 border-brand-cyan pl-6 leading-none">Why ProAct AI?</h2>
             <p className="text-slate-600 font-medium mb-6">Designed for high-trust enterprise retail environments.</p>
             <div className="space-y-4">
                <div className="flex gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-brand-cyan/10 text-brand-cyan flex items-center justify-center shrink-0 group-hover:brand-gradient group-hover:text-white transition-all shadow-sm">
                    <Rocket size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">Enterprise Scalability</h4>
                    <p className="text-slate-500 text-xs leading-relaxed font-medium">Engineered to handle thousands of concurrent streams across massive geographical footprints.</p>
                  </div>
                </div>
                <div className="flex gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-brand-violet/10 text-brand-violet flex items-center justify-center shrink-0 group-hover:brand-gradient group-hover:text-white transition-all shadow-sm">
                    <Globe size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">India-First, Global-Ready</h4>
                    <p className="text-slate-500 text-xs leading-relaxed font-medium">Optimized for diverse lighting and varied store layouts common in emerging markets.</p>
                  </div>
                </div>
                <div className="flex gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-brand-magenta/10 text-brand-magenta flex items-center justify-center shrink-0 group-hover:brand-gradient group-hover:text-white transition-all shadow-sm">
                    <Lock size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">Privacy by Design</h4>
                    <p className="text-slate-500 text-xs leading-relaxed font-medium">Built to exceed global security standards, ensuring customer and staff privacy through metadata processing.</p>
                  </div>
                </div>
             </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-4 brand-gradient opacity-20 blur-2xl rounded-full group-hover:opacity-30 transition-opacity"></div>
            <div className="relative bg-white rounded-[32px] overflow-hidden shadow-2xl border border-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-[400px] object-cover transition-all duration-700" 
                alt="ProAct AI Vision Analytics in Fashion Store" 
              />
              <div className="absolute inset-0 bg-brand-violet/10 mix-blend-overlay"></div>
              
              {/* Analytics Overlays: Simulating numbers/IDs above heads */}
              <div className="absolute top-[20%] left-[25%] group-hover:scale-110 transition-transform">
                <div className="bg-brand-cyan text-white text-[9px] font-black px-2 py-0.5 rounded shadow-lg">ID: #882</div>
                <div className="w-px h-8 bg-brand-cyan/60 mx-auto"></div>
              </div>
              <div className="absolute top-[35%] left-[55%] group-hover:scale-110 transition-transform">
                <div className="bg-brand-magenta text-white text-[9px] font-black px-2 py-0.5 rounded shadow-lg animate-pulse">DWELL: 5:12m</div>
                <div className="w-px h-10 bg-brand-magenta/60 mx-auto"></div>
              </div>
              <div className="absolute top-[15%] left-[75%] group-hover:scale-110 transition-transform">
                <div className="bg-brand-purple text-white text-[9px] font-black px-2 py-0.5 rounded shadow-lg">TAG: ACTIVE</div>
                <div className="w-px h-6 bg-brand-purple/60 mx-auto"></div>
              </div>

              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur px-4 py-3 rounded-2xl border border-white/50 shadow-2xl flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-[10px] font-black uppercase text-slate-800 tracking-wider">Processing Stream...</span>
                </div>
                <div className="text-[10px] font-black text-brand-violet bg-brand-violet/5 px-2 py-1 rounded-md">98.4% Accuracy</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team Section */}
      <section className="py-12 bg-slate-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-10 max-w-4xl mx-auto">
             <h2 className="text-3xl font-black text-slate-900 mb-2">Leadership Team</h2>
             <p className="text-lg font-medium text-slate-700 leading-relaxed italic">
               2nd time founders and AI-experts shipping <span className="brand-text-gradient font-black">15+ AI/ML products</span> driving <span className="brand-text-gradient font-black"> &gt;$50M in revenue</span>
             </p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             {team.map((member, i) => (
               <div key={i} className="bg-white rounded-[24px] border border-slate-100 overflow-hidden shadow-lg hover:shadow-2xl transition-all flex flex-col group">
                  <div className="aspect-square relative bg-slate-50 overflow-hidden flex items-center justify-center p-4">
                    <div className="absolute inset-0 brand-gradient opacity-5 group-hover:opacity-15 transition-opacity"></div>
                    <img 
                      src={member.imageUrl} 
                      alt={member.name} 
                      className="max-w-full max-h-full w-auto h-auto object-contain relative z-10 grayscale group-hover:grayscale-0 transition-all duration-500" 
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 flex-grow bg-white">
                    <h4 className="font-black text-xl text-slate-900 mb-1">{member.name}</h4>
                    <p className="text-[10px] text-brand-violet font-black uppercase tracking-widest mb-3">{member.role}</p>
                    
                    <div className="space-y-3">
                      <div className="flex items-start">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan mt-1.5 mr-2 shrink-0"></div>
                        <p className="text-xs font-bold text-slate-800">{member.university}</p>
                      </div>
                      <ul className="space-y-1">
                        {member.bio.map((point, idx) => (
                          <li key={idx} className="flex items-start text-[10px] text-slate-500 leading-relaxed font-medium">
                            <div className="w-1 h-1 rounded-full bg-slate-300 mt-1.5 mr-2 shrink-0"></div>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
               </div>
             ))}
           </div>
        </div>
      </section>
    </div>
  );
};

export default About;
