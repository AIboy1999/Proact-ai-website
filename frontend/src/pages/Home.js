import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { 
  Play,
  ChevronRight,
  ChevronDown,
  Footprints,
  Timer,
  ListOrdered,
  Map,
  UserCheck,
  Bell,
  Quote,
  Store,
  UtensilsCrossed,
  Factory,
  Check,
  Camera,
  Cpu,
  BarChart3,
  Zap
} from 'lucide-react';

// Animated Counter Component
const AnimatedStat = ({ value, suffix = '', label, icon }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [isInView, value]);
  
  return (
    <div ref={ref} className="text-center" data-testid={`stat-${label.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center text-white">
        {icon}
      </div>
      <div className="text-3xl md:text-4xl font-bold font-heading text-white mb-1">
        <span>{count.toLocaleString()}</span>
        <span className="text-cyan-400">{suffix}</span>
      </div>
      <p className="text-sm text-white/60 font-medium">{label}</p>
    </div>
  );
};

// Section wrapper with animation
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

// FAQ Accordion Item
const FAQItem = ({ question, answer, isOpen, onClick, index }) => {
  return (
    <div className="border-b border-border last:border-b-0">
      <button
        onClick={onClick}
        className="w-full py-5 flex items-center justify-between text-left hover:text-primary transition-colors"
        data-testid={`faq-${index}`}
      >
        <div className="flex items-center gap-4">
          <span className="text-sm font-bold text-primary">0{index + 1}.</span>
          <span className="font-semibold text-foreground">{question}</span>
        </div>
        <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-5 pl-10 text-muted-foreground text-sm leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Home = () => {
  const [activeIndustry, setActiveIndustry] = useState('retail');
  const [activeFAQ, setActiveFAQ] = useState(0);
  const [activeDashboard, setActiveDashboard] = useState(0);

  const industries = {
    retail: {
      title: "Retail Enterprises",
      features: [
        "Opening and closing time monitoring",
        "Footfall and conversion tracking",
        "Customer Gender & Age Segmentation",
        "Hourly, daily and monthly insights"
      ]
    },
    fnb: {
      title: "Food & Beverage",
      features: [
        "Hygiene & Compliance monitoring",
        "Delivery partner wait-time tracking",
        "Kitchen operations optimization",
        "Queue management & alerts"
      ]
    },
    manufacturing: {
      title: "Manufacturing",
      features: [
        "PPE & Safety compliance",
        "Staff presence in critical zones",
        "Vehicle in/out tracking",
        "Inventory movement monitoring"
      ]
    }
  };

  const howItWorks = [
    { icon: <Camera className="w-6 h-6" />, title: "Seamless Integration", desc: "Use your existing camera systems—no new hardware needed." },
    { icon: <Cpu className="w-6 h-6" />, title: "AI Engine", desc: "Our pre-trained models start analyzing immediately." },
    { icon: <Zap className="w-6 h-6" />, title: "Quick Setup", desc: "Plug in and configure cameras within minutes." },
    { icon: <BarChart3 className="w-6 h-6" />, title: "Live Insights", desc: "View real-time analytics on operations and trends." }
  ];

  const dashboardFeatures = [
    { title: "Footfall Tracking", desc: "Monitor store visitor counts with accurate breakdown of gender, age-group, and timing of store visit." },
    { title: "Store Analytics", desc: "Track foot traffic with precision. Identify engaged vs casual visitors. Tailor layout for better conversions." },
    { title: "Live Alerts", desc: "Get real-time alerts for incidents, compliance breaches, and operational anomalies." },
    { title: "Heatmaps", desc: "Visualize customer movement patterns and identify hotspots and dead zones in your store." },
    { title: "Staff Activity", desc: "Monitor staff presence, interaction frequency, and optimize scheduling based on traffic." },
    { title: "Custom Reports", desc: "Generate detailed reports with hourly, daily, weekly, and monthly insights." }
  ];

  const testimonials = [
    {
      quote: "ProAct AI helped us uncover growth opportunities across our stores. Now we know exactly when to add staff and whether stores open on time.",
      company: "National Retail Chain",
      metric: "24% efficiency gain"
    },
    {
      quote: "We were using guesswork for customer segmentation. ProAct AI does it for us every day with accurate data-driven decisions.",
      company: "Fashion Group",
      metric: "500+ stores"
    },
    {
      quote: "A game changer for our operations. The live monitoring and intelligent alerts elevated our customer experience significantly.",
      company: "QSR Brand",
      metric: "35% less wait time"
    }
  ];

  const faqs = [
    { question: "How can ProAct AI boost sales and engagement?", answer: "ProAct AI helps you track customer movement, understand demographics, and identify why some visitors leave without purchasing. With these insights, you can optimize store layout, personalize promotions, and engage customers better." },
    { question: "Do I need special equipment to use ProAct AI?", answer: "No, ProAct AI works with your existing CCTV cameras. Our AI integrates seamlessly to transform them into advanced analytics tools, with no need for additional hardware." },
    { question: "Can ProAct AI manage multiple store locations?", answer: "Yes! ProAct AI allows you to manage and monitor multiple store locations from a single dashboard, ensuring consistent performance and insights across all your stores." },
    { question: "How does ProAct AI ensure data security and privacy?", answer: "We take data security seriously. ProAct AI uses end-to-end encryption, offers face blurring, and complies with industry standards to ensure your customer data is protected at all times." },
    { question: "How quickly can I see results from ProAct AI?", answer: "Most clients see improved footfall tracking, better store layout efficiency, and increased conversions within just a few weeks. Real-time data empowers you to make faster, smarter decisions." },
    { question: "How do I schedule a demo?", answer: "You can easily schedule a personalized demo by clicking the 'Request Demo' button. Our team will tailor the demo to show you exactly how ProAct AI can improve your operations." }
  ];

  const modules = [
    { name: "Footfall Analytics", icon: Footprints },
    { name: "Dwell Time", icon: Timer },
    { name: "Queue Management", icon: ListOrdered },
    { name: "Heatmaps", icon: Map },
    { name: "Staff Activity", icon: UserCheck },
    { name: "Real-time Alerts", icon: Bell }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section - Dark Theme */}
      <section data-testid="hero-section" className="relative py-20 lg:py-28 bg-[#0a0a1a] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNCAxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjAyIi8+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        
        <div className="container-custom relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-12">
            <AnimatedSection>
              <h1 className="text-4xl lg:text-6xl font-extrabold font-heading text-white leading-[1.1] mb-6">
                Turn Your CCTV Into
                <span className="block mt-2" style={{
                  background: 'linear-gradient(90deg, #00D4FF 0%, #7B68EE 50%, #FF1493 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
                  Intelligent Analytics
                </span>
              </h1>
              <p className="text-lg text-white/70 max-w-2xl mx-auto mb-8">
                AI-driven platform that transforms real-time video feeds into actionable insights, enhancing operational efficiency across retail, F&B, and manufacturing.
              </p>
              <Link 
                to="/contact" 
                data-testid="hero-cta-primary"
                className="inline-flex items-center px-8 py-4 rounded-full font-bold text-white shadow-lg hover:shadow-xl transition-all"
                style={{ background: 'linear-gradient(90deg, #00D4FF 0%, #7B68EE 50%, #FF1493 100%)' }}
              >
                Book Demo
                <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
            </AnimatedSection>
          </div>

          {/* Stats */}
          <AnimatedSection delay={0.2}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <AnimatedStat value={500} suffix="+" label="Retail Stores" icon={<Store className="w-5 h-5" />} />
              <AnimatedStat value={12000} suffix="+" label="Cameras Integrated" icon={<Camera className="w-5 h-5" />} />
              <AnimatedStat value={45} label="Cities Active" icon={<Map className="w-5 h-5" />} />
              <AnimatedStat value={100000} suffix="+" label="Alerts Sent" icon={<Bell className="w-5 h-5" />} />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Industry Tabs Section */}
      <section data-testid="industries-section" className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center mb-12">
              <p className="text-sm font-bold text-primary uppercase tracking-wider mb-2">AI THAT WORKS WHERE YOU DO</p>
              <h2 className="text-3xl lg:text-4xl font-bold font-heading text-foreground">Industries We Serve</h2>
            </div>
          </AnimatedSection>

          {/* Industry Tabs */}
          <AnimatedSection delay={0.1}>
            <div className="flex justify-center gap-4 mb-10">
              {[
                { id: 'retail', label: 'Retail', icon: <Store className="w-5 h-5" /> },
                { id: 'fnb', label: 'F&B', icon: <UtensilsCrossed className="w-5 h-5" /> },
                { id: 'manufacturing', label: 'Manufacturing', icon: <Factory className="w-5 h-5" /> }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveIndustry(tab.id)}
                  data-testid={`industry-tab-${tab.id}`}
                  className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all ${
                    activeIndustry === tab.id
                      ? 'text-white shadow-lg'
                      : 'bg-secondary text-foreground hover:bg-secondary/80'
                  }`}
                  style={activeIndustry === tab.id ? { background: 'linear-gradient(90deg, #00D4FF 0%, #7B68EE 50%, #FF1493 100%)' } : {}}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {/* Industry Content */}
          <AnimatedSection delay={0.2}>
            <div className="bg-secondary/30 rounded-3xl p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <div>
                  <h3 className="text-2xl font-bold font-heading text-foreground mb-6">{industries[activeIndustry].title}</h3>
                  <ul className="space-y-4">
                    {industries[activeIndustry].features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                          <Check className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-foreground font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link 
                    to="/solutions" 
                    className="inline-flex items-center mt-8 text-primary font-semibold hover:underline"
                  >
                    Learn more <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-tr from-cyan-400/20 via-purple-500/10 to-pink-500/20 rounded-3xl blur-2xl"></div>
                  <img 
                    src="https://customer-assets.emergentagent.com/job_better-site-13/artifacts/30tjmmjt_Dashboard.jpeg"
                    alt="ProAct AI Dashboard"
                    className="relative rounded-2xl shadow-2xl border border-border"
                  />
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* How It Works - Numbered Steps */}
      <section data-testid="how-it-works-section" className="section-padding bg-[#0a0a1a] text-white">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center mb-12">
              <p className="text-sm font-bold text-cyan-400 uppercase tracking-wider mb-2">EFFORTLESS SETUP. POWERFUL INTELLIGENCE.</p>
              <h2 className="text-3xl lg:text-4xl font-bold font-heading">How ProAct AI Works</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((step, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div 
                  data-testid={`how-it-works-step-${i}`}
                  className="relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400/30 transition-all group"
                >
                  <div className="absolute -top-4 -left-2 w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                    {i + 1}
                  </div>
                  <div className="mt-4">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-cyan-400 mb-4 group-hover:bg-cyan-400/20 transition-colors">
                      {step.icon}
                    </div>
                    <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                    <p className="text-white/60 text-sm">{step.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Features Carousel */}
      <section data-testid="dashboard-section" className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center mb-12">
              <p className="text-sm font-bold text-primary uppercase tracking-wider mb-2">EXPLORE PROACT AI DASHBOARD</p>
              <h2 className="text-3xl lg:text-4xl font-bold font-heading text-foreground">Manage It All In One Place</h2>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-tr from-cyan-400/20 via-purple-500/10 to-pink-500/20 rounded-3xl blur-2xl opacity-50"></div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border">
                  <img 
                    src="https://customer-assets.emergentagent.com/job_better-site-13/artifacts/30tjmmjt_Dashboard.jpeg"
                    alt="ProAct AI Dashboard"
                    className="w-full"
                  />
                </div>
              </div>

              <div className="space-y-4">
                {dashboardFeatures.map((feature, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveDashboard(i)}
                    data-testid={`dashboard-feature-${i}`}
                    className={`w-full text-left p-4 rounded-xl transition-all ${
                      activeDashboard === i 
                        ? 'bg-primary/10 border-2 border-primary' 
                        : 'bg-secondary hover:bg-secondary/80 border-2 border-transparent'
                    }`}
                  >
                    <h4 className={`font-bold ${activeDashboard === i ? 'text-primary' : 'text-foreground'}`}>
                      {feature.title}
                    </h4>
                    {activeDashboard === i && (
                      <motion.p 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="text-muted-foreground text-sm mt-2"
                      >
                        {feature.desc}
                      </motion.p>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Feature dots */}
          <div className="flex justify-center gap-2 mt-8">
            {dashboardFeatures.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveDashboard(i)}
                className={`w-3 h-3 rounded-full transition-all ${
                  activeDashboard === i ? 'bg-primary w-8' : 'bg-border'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Modules Bento Grid */}
      <section data-testid="modules-section" className="section-padding bg-secondary/30">
        <div className="container-custom">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold font-heading text-foreground mb-2">The Intelligence Stack</h2>
                <p className="text-muted-foreground">Modular components designed for immediate operational ROI.</p>
              </div>
              <Link 
                to="/solutions" 
                data-testid="modules-cta"
                className="bg-foreground text-white font-semibold px-6 py-3 rounded-full flex items-center hover:opacity-90 transition-all text-sm"
              >
                Explore All Modules <ChevronRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </AnimatedSection>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {modules.map((module, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div 
                  data-testid={`module-card-${i}`}
                  className="bg-white p-8 rounded-2xl border border-border text-center hover:-translate-y-1 hover:shadow-lg transition-all group"
                >
                  <div 
                    className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 text-white transition-all"
                    style={{ background: 'linear-gradient(135deg, #00D4FF 0%, #7B68EE 50%, #FF1493 100%)' }}
                  >
                    <module.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold font-heading text-foreground">{module.name}</h3>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section data-testid="testimonials-section" className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center mb-12">
              <p className="text-sm font-bold text-primary uppercase tracking-wider mb-2">USER TESTIMONIALS</p>
              <h2 className="text-3xl lg:text-4xl font-bold font-heading text-foreground">
                See Why Industry Leaders Trust ProAct AI
              </h2>
            </div>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <AnimatedSection key={i} delay={i * 0.15}>
                <div 
                  data-testid={`testimonial-card-${i}`}
                  className="bg-secondary/30 p-8 rounded-2xl border border-border h-full flex flex-col"
                >
                  <Quote className="w-10 h-10 text-primary/20 mb-4" />
                  <p className="text-foreground font-medium leading-relaxed flex-grow mb-6">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <p className="font-semibold text-foreground text-sm">{testimonial.company}</p>
                    <div 
                      className="px-3 py-1 rounded-full text-xs font-bold text-white"
                      style={{ background: 'linear-gradient(90deg, #00D4FF 0%, #7B68EE 50%, #FF1493 100%)' }}
                    >
                      {testimonial.metric}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section data-testid="faq-section" className="section-padding bg-secondary/30">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center mb-12">
              <p className="text-sm font-bold text-primary uppercase tracking-wider mb-2">FREQUENTLY ASKED QUESTIONS</p>
              <h2 className="text-3xl lg:text-4xl font-bold font-heading text-foreground">
                Got Questions? We've Got Answers.
              </h2>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-border p-6 md:p-8">
              {faqs.map((faq, i) => (
                <FAQItem
                  key={i}
                  index={i}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={activeFAQ === i}
                  onClick={() => setActiveFAQ(activeFAQ === i ? -1 : i)}
                />
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Final CTA - Video Background Style */}
      <section data-testid="cta-section" className="relative py-20 bg-[#0a0a1a] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/30 via-transparent to-transparent"></div>
        
        <div className="container-custom relative z-10 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-5xl font-bold font-heading text-white mb-6">
              Let's Start Growing Your Business.
            </h2>
            <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
              Transform your existing cameras into powerful analytics tools. Get started today.
            </p>
            <Link 
              to="/contact" 
              data-testid="cta-primary"
              className="inline-flex items-center px-10 py-4 rounded-full font-bold text-white shadow-lg hover:shadow-xl transition-all text-lg"
              style={{ background: 'linear-gradient(90deg, #00D4FF 0%, #7B68EE 50%, #FF1493 100%)' }}
            >
              Get Started
              <ChevronRight className="ml-2 w-5 h-5" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Home;
