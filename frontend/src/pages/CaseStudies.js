import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';

const AnimatedSection = ({ children, className = '', delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const CaseStudies = () => {
  const [filter, setFilter] = useState('All');
  
  const cases = [
    { 
      title: "Luxury Fashion Flagship", 
      industry: "Retail", 
      challenge: "High checkout abandonment", 
      result: "18% Revenue boost", 
      category: "Conversion",
      imageUrl: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=800"
    },
    { 
      title: "National Lifestyle Chain", 
      industry: "Retail", 
      challenge: "Inefficient floor staffing", 
      result: "24% Staff ROI uplift", 
      category: "Staffing",
      imageUrl: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800"
    },
    { 
      title: "Global Apparel Giant", 
      industry: "Retail", 
      challenge: "Stock-out invisibility", 
      result: "12% Inventory accuracy", 
      category: "Inventory",
      imageUrl: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&q=80&w=800"
    },
    { 
      title: "Premium Boutique Group", 
      industry: "Retail", 
      challenge: "Dead zone optimization", 
      result: "30% Pathing efficiency", 
      category: "Heatmap",
      imageUrl: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?auto=format&fit=crop&q=80&w=800"
    },
    { 
      title: "Department Store Network", 
      industry: "Retail", 
      challenge: "Peak rush queueing", 
      result: "-4min Wait time", 
      category: "Queue",
      imageUrl: "https://images.unsplash.com/photo-1445013166954-df350020d86f?auto=format&fit=crop&q=80&w=800"
    },
    { 
      title: "Footwear Retail Giant", 
      industry: "Retail", 
      challenge: "Display engagement tracking", 
      result: "+40% Interaction rate", 
      category: "Visuals",
      imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const categories = ['All', 'Retail', 'QSR'];
  const filteredCases = filter === 'All' ? cases : cases.filter(c => c.industry === filter);

  return (
    <div data-testid="case-studies-page" className="bg-white">
      {/* Hero */}
      <section className="py-16 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-50"></div>
        <div className="container-custom relative z-10">
          <AnimatedSection>
            <h1 className="text-4xl lg:text-6xl font-extrabold font-heading text-foreground mb-6">
              Impact <span className="text-gradient">Catalog.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Real-world retail deployments. We turn complex video feeds into simple, actionable ROI metrics.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <AnimatedSection>
            <div className="flex space-x-3 mb-10 overflow-x-auto pb-4">
              {categories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setFilter(cat)}
                  data-testid={`filter-${cat.toLowerCase()}`}
                  className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all border ${
                    filter === cat 
                      ? 'bg-primary text-white border-primary' 
                      : 'bg-white text-foreground border-border hover:border-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCases.map((c, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div 
                  data-testid={`case-study-card-${i}`}
                  className="card-base overflow-hidden group"
                >
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img 
                      src={c.imageUrl} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                      alt={c.title} 
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-foreground border border-border">
                      {c.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">{c.industry}</div>
                    <h3 className="text-xl font-bold font-heading text-foreground mb-4">{c.title}</h3>
                    
                    <div className="space-y-3 mb-6">
                      <div className="p-3 bg-secondary rounded-xl">
                        <span className="text-xs font-semibold text-muted-foreground uppercase block mb-1">Challenge</span>
                        <span className="text-foreground text-sm font-medium">{c.challenge}</span>
                      </div>
                      <div className="p-3 bg-primary/5 rounded-xl border border-primary/10">
                        <span className="text-xs font-semibold text-primary uppercase block mb-1">Impact Delivered</span>
                        <span className="text-primary font-bold text-lg">{c.result}</span>
                      </div>
                    </div>
                    
                    <Link 
                      to="/contact" 
                      className="w-full inline-block text-center bg-foreground text-white py-3 rounded-xl text-sm font-semibold hover:bg-primary transition-all"
                    >
                      Explore Solution
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container-custom">
          <AnimatedSection>
            <div className="bg-foreground rounded-3xl p-12 text-center text-white">
              <h2 className="text-2xl font-bold font-heading mb-4">See your store through ProAct AI.</h2>
              <p className="text-white/70 mb-8 max-w-xl mx-auto">
                Join the world's most innovative retailers using Vision AI to drive growth.
              </p>
              <Link 
                to="/contact" 
                data-testid="case-studies-cta"
                className="bg-white text-foreground px-8 py-3 rounded-full font-bold hover:bg-primary hover:text-white transition-all"
              >
                Request Similar Pilot
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default CaseStudies;
