import React, { useEffect, useState } from 'react';
import { ChevronDown, Sparkles, TrendingUp, Target, Zap, Search, MousePointer, Globe, CheckCircle, Star, Phone, Mail, MessageCircle } from 'lucide-react';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(prev => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting
          }));
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    document.querySelectorAll('[id]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] overflow-x-hidden">
      {/* Background Decorations */}
      <div className="fixed inset-0 pointer-events-none">
        <div 
          className="absolute top-20 right-20 w-64 h-64 rounded-full opacity-20"
          style={{ 
            background: 'linear-gradient(135deg, #FF7EB6, #FFD166)',
            transform: `translateY(${scrollY * 0.3}px)` 
          }}
        />
        <div 
          className="absolute bottom-40 left-10 w-48 h-48 rounded-full opacity-15"
          style={{ 
            background: 'linear-gradient(135deg, #3DDAD7, #1E90FF)',
            transform: `translateY(${scrollY * -0.2}px)` 
          }}
        />
        <div 
          className="absolute top-1/2 left-1/2 w-32 h-32 rounded-full opacity-10"
          style={{ 
            background: 'linear-gradient(135deg, #7F5AF0, #1E2A78)',
            transform: `translate(-50%, -50%) translateY(${scrollY * 0.1}px)` 
          }}
        />
      </div>

      {/* Sticky Lead Bar */}
      {scrollY > 800 && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-white/20 py-3 px-4 animate-slideDown">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <span className="text-sm font-medium text-[#333333]">
              🎯 Free SEO Audit + Business Growth Consultation
            </span>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-[#7F5AF0] to-[#1E2A78] text-white px-4 py-2 rounded-lg text-sm font-medium hover:transform hover:-translate-y-1 transition-all duration-300"
            >
              Claim Now
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
          <div className={`transition-all duration-1000 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="inline-block mb-6">
              <div className="bg-white/15 backdrop-blur-lg rounded-2xl border border-white/20 px-6 py-3 shadow-lg">
                <span className="text-[#7F5AF0] font-medium">✨ Certified Digital Marketing Expert</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-[#1E2A78] mb-6 leading-tight">
              Stop Guessing.<br />
              <span className="bg-gradient-to-r from-[#7F5AF0] to-[#1E2A78] bg-clip-text text-transparent">
                Start Growing.
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-[#333333] mb-8 max-w-3xl mx-auto leading-relaxed">
              Get a <strong className="text-[#7F5AF0]">free SEO audit</strong> + personalized business growth consultation. 
              No fluff, just actionable strategies that actually work.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-gradient-to-r from-[#7F5AF0] to-[#1E2A78] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 animate-pulse"
              >
                Get My Free SEO Audit 🚀
              </button>
              <button
                onClick={() => scrollToSection('case-study')}
                className="bg-white/15 backdrop-blur-lg border border-white/20 text-[#1E2A78] px-8 py-4 rounded-xl font-semibold text-lg hover:transform hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
              >
                See 30-Second Demo ▶️
              </button>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-[#333333] mb-12">
              <div className="flex items-center gap-2">
                <Search className="w-5 h-5 text-[#3DDAD7]" />
                <span>SEO Optimization</span>
              </div>
              <div className="flex items-center gap-2">
                <MousePointer className="w-5 h-5 text-[#3DDAD7]" />
                <span>Google & Meta Ads</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-[#3DDAD7]" />
                <span>Website Development</span>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 px-6 py-4 inline-block shadow-lg">
              <span className="text-[#333333] font-medium">
                💼 Trusted by 30+ Businesses • 📈 Average 240% Growth in 90 Days
              </span>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-[#7F5AF0]" />
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="py-20 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center mb-16 transition-all duration-1000 delay-200 ${isVisible.problem ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1E2A78] mb-6">
              Why Most Marketing <span className="text-[#7F5AF0]">Fails</span>
            </h2>
            <p className="text-xl text-[#333333] max-w-2xl mx-auto">
              Let's be honest. Most businesses waste thousands on marketing that doesn't work.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Target className="w-12 h-12 text-[#FF7EB6]" />,
                title: "Random Tactics",
                description: "Throwing money at Facebook ads and hoping something sticks. No strategy, just burning cash."
              },
              {
                icon: <Zap className="w-12 h-12 text-[#FFD166]" />,
                title: "Bad Targeting",
                description: "Marketing to everyone means marketing to no one. Your message gets lost in the noise."
              },
              {
                icon: <TrendingUp className="w-12 h-12 text-[#3DDAD7]" />,
                title: "Broken Funnel",
                description: "Traffic without conversion is just expensive entertainment. Your funnel needs fixing."
              }
            ].map((item, index) => (
              <div
                key={index}
                className={`bg-white/15 backdrop-blur-lg rounded-2xl border border-white/20 p-8 shadow-lg hover:transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 ${isVisible.problem ? `opacity-100 translate-y-0` : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${600 + index * 200}ms` }}
              >
                <div className="mb-6">{item.icon}</div>
                <h3 className="text-2xl font-bold text-[#1E2A78] mb-4">{item.title}</h3>
                <p className="text-[#333333] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Growth Roadmap */}
      <section id="roadmap" className="py-20 bg-gradient-to-b from-transparent to-white/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible.roadmap ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1E2A78] mb-6">
              Our <span className="bg-gradient-to-r from-[#7F5AF0] to-[#1E2A78] bg-clip-text text-transparent">90-Day Growth</span> Roadmap
            </h2>
            <p className="text-xl text-[#333333] max-w-2xl mx-auto">
              Here's exactly how we'll transform your business in the next 90 days.
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-[#7F5AF0] to-[#3DDAD7]"></div>
            
            <div className="space-y-16">
              {[
                {
                  phase: "Days 1-30",
                  title: "Audit & Foundation",
                  description: "Complete SEO audit, competitor analysis, and strategic foundation setup.",
                  icon: <Search className="w-8 h-8" />
                },
                {
                  phase: "Days 31-60",
                  title: "Launch & Optimize",
                  description: "Launch campaigns, optimize funnels, and start driving qualified traffic.",
                  icon: <Zap className="w-8 h-8" />
                },
                {
                  phase: "Days 61-90",
                  title: "Scale & Dominate",
                  description: "Scale winning campaigns, expand reach, and dominate your market.",
                  icon: <TrendingUp className="w-8 h-8" />
                }
              ].map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} transition-all duration-1000 ${isVisible.roadmap ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${index * 300}ms` }}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                    <div className="bg-white/15 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-lg">
                      <div className="text-[#7F5AF0] font-semibold mb-2">{item.phase}</div>
                      <h3 className="text-2xl font-bold text-[#1E2A78] mb-3">{item.title}</h3>
                      <p className="text-[#333333]">{item.description}</p>
                    </div>
                  </div>
                  
                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-gradient-to-r from-[#7F5AF0] to-[#1E2A78] rounded-full flex items-center justify-center text-white shadow-xl">
                      {item.icon}
                    </div>
                  </div>
                  
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="text-center mt-12">
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-[#3DDAD7] to-[#1E90FF] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:transform hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              Book Your 10-Min SEO Audit 📊
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible.services ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1E2A78] mb-6">
              Services That Actually <span className="text-[#7F5AF0]">Work</span>
            </h2>
            <p className="text-xl text-[#333333] max-w-2xl mx-auto">
              No cookie-cutter solutions. Every strategy is custom-built for your business.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Search className="w-12 h-12 text-[#3DDAD7]" />,
                title: "SEO That Ranks",
                description: "Get found by customers actively searching for your services. Dominate page 1 and stay there.",
                features: ["Keyword research", "On-page optimization", "Technical SEO", "Content strategy"]
              },
              {
                icon: <MousePointer className="w-12 h-12 text-[#7F5AF0]" />,
                title: "Google & Meta Ads",
                description: "Turn ad spend into profit with campaigns that actually convert. No wasted budget.",
                features: ["Campaign setup", "Audience targeting", "Creative optimization", "Conversion tracking"]
              },
              {
                icon: <Globe className="w-12 h-12 text-[#FF7EB6]" />,
                title: "Website Development",
                description: "Fast, mobile-friendly websites that turn visitors into customers. Built for conversion.",
                features: ["Responsive design", "Speed optimization", "Conversion funnels", "Analytics setup"]
              }
            ].map((service, index) => (
              <div
                key={index}
                className={`group bg-white/15 backdrop-blur-lg rounded-2xl border border-white/20 p-8 shadow-lg hover:transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 ${isVisible.services ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-[#1E2A78] mb-4">{service.title}</h3>
                <p className="text-[#333333] mb-6">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-[#333333]">
                      <CheckCircle className="w-4 h-4 text-[#3DDAD7]" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="w-full bg-gradient-to-r from-[#7F5AF0] to-[#1E2A78] text-white py-3 rounded-xl font-medium hover:transform hover:-translate-y-1 transition-all duration-300"
                >
                  Get Started →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Neuro-Marketing Section */}
      <section id="neuro-marketing" className="py-20 bg-gradient-to-b from-white/30 to-transparent">
        <div className="max-w-6xl mx-auto px-6">
          {/* Scarcity */}
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible['neuro-marketing'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="bg-gradient-to-r from-[#FF7EB6] to-[#FFD166] text-white px-6 py-3 rounded-xl inline-block mb-6 animate-pulse">
              ⚡ Only 6 FREE SEO audits + consultations left this month
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1E2A78] mb-6">
              Don't Let Your Competitors <span className="text-[#7F5AF0]">Win</span>
            </h2>
            <p className="text-xl text-[#333333] max-w-2xl mx-auto mb-8">
              While you're thinking about it, your competitors are already taking your customers.
            </p>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-[#7F5AF0] to-[#1E2A78] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 animate-pulse"
            >
              Claim Your Spot Now 🔥
            </button>
          </div>
          
          {/* Social Proof */}
          <div className="bg-white/15 backdrop-blur-lg rounded-2xl border border-white/20 p-8 shadow-lg mb-12">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-[#1E2A78] mb-4">What Our Clients Say</h3>
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-[#FFD166] fill-current" />
                ))}
                <span className="ml-2 text-[#333333] font-medium">4.9/5 from 50+ reviews</span>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                <p className="text-[#333333] mb-4">
                  "Abhishek transformed our online presence completely. Our leads increased by 300% in just 2 months!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-[#7F5AF0] to-[#1E2A78] rounded-full flex items-center justify-center text-white font-bold">
                    R
                  </div>
                  <div>
                    <div className="font-semibold text-[#1E2A78]">Rajesh Kumar</div>
                    <div className="text-sm text-[#333333]">CEO, TechStart Solutions</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                <p className="text-[#333333] mb-4">
                  "Best investment we made for our business. ROI was 450% in the first quarter!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-[#3DDAD7] to-[#1E90FF] rounded-full flex items-center justify-center text-white font-bold">
                    P
                  </div>
                  <div>
                    <div className="font-semibold text-[#1E2A78]">Priya Sharma</div>
                    <div className="text-sm text-[#333333]">Founder, FreshMart</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { number: "240%", label: "Average Growth" },
              { number: "30+", label: "Happy Clients" },
              { number: "4.9★", label: "Client Rating" },
              { number: "90", label: "Days to Results" }
            ].map((stat, index) => (
              <div
                key={index}
                className={`text-center bg-white/15 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-lg transition-all duration-1000 ${isVisible['neuro-marketing'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-3xl font-bold text-[#7F5AF0] mb-2">{stat.number}</div>
                <div className="text-[#333333] font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Case Study */}
      <section id="case-study" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible['case-study'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1E2A78] mb-6">
              Real Results: <span className="text-[#7F5AF0]">GreenBite Case Study</span>
            </h2>
            <p className="text-xl text-[#333333] max-w-2xl mx-auto">
              <em>*Fictional case study for demonstration purposes</em><br />
              See how we helped a local F&B business in Ahmedabad dominate their market.
            </p>
          </div>
          
          <div className="bg-white/15 backdrop-blur-lg rounded-2xl border border-white/20 p-8 shadow-lg">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-[#1E2A78] mb-4">The Challenge</h3>
                  <p className="text-[#333333] mb-4">
                    GreenBite, a healthy food restaurant chain, was struggling with:
                  </p>
                  <ul className="space-y-2">
                    {[
                      "Zero online visibility",
                      "90% reliance on walk-ins",
                      "₹45,000 monthly ad spend with no results",
                      "Competitors dominating delivery apps"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-[#333333]">
                        <div className="w-2 h-2 bg-[#FF7EB6] rounded-full"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-[#1E2A78] mb-4">Our Strategy</h3>
                  <ul className="space-y-2">
                    {[
                      "Local SEO optimization for food delivery",
                      "Targeted Google & Facebook ads",
                      "Conversion-optimized landing pages",
                      "Review management system"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-[#333333]">
                        <CheckCircle className="w-4 h-4 text-[#3DDAD7]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-[#1E2A78] mb-8 text-center">90-Day Results</h3>
                <div className="space-y-6">
                  {[
                    { metric: "Online Orders", before: "12/day", after: "89/day", growth: "+641%" },
                    { metric: "Monthly Revenue", before: "₹3.2L", after: "₹11.8L", growth: "+268%" },
                    { metric: "Google Ranking", before: "Not Found", after: "#1 Local", growth: "Top 3" },
                    { metric: "Ad Spend ROI", before: "₹0", after: "₹4.2", growth: "420% ROI" }
                  ].map((result, index) => (
                    <div
                      key={index}
                      className={`bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20 transition-all duration-1000 ${isVisible['case-study'] ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
                      style={{ transitionDelay: `${index * 200}ms` }}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-[#333333] font-medium">{result.metric}</span>
                        <span className="text-[#3DDAD7] font-bold text-lg">{result.growth}</span>
                      </div>
                      <div className="flex justify-between items-center mt-2 text-sm">
                        <span className="text-[#666]">Before: {result.before}</span>
                        <span className="text-[#1E2A78] font-semibold">After: {result.after}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="text-center mt-12">
              <div className="bg-gradient-to-r from-[#FFD166]/20 to-[#FF7EB6]/20 rounded-xl p-6 mb-6">
                <p className="text-[#1E2A78] font-semibold text-lg">
                  "This transformation happened in just 90 days. Imagine what we can do for your business."
                </p>
              </div>
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-gradient-to-r from-[#7F5AF0] to-[#1E2A78] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
              >
                See How This Could Work for You →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-20 bg-gradient-to-b from-transparent to-white/30">
        <div className="max-w-4xl mx-auto px-6">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1E2A78] mb-6">
              Ready to <span className="bg-gradient-to-r from-[#7F5AF0] to-[#1E2A78] bg-clip-text text-transparent">Transform</span> Your Business?
            </h2>
            <p className="text-xl text-[#333333] max-w-2xl mx-auto mb-8">
              Get your free SEO audit + personalized growth consultation. No hard selling, just actionable insights delivered in 48 hours.
            </p>
            <div className="bg-gradient-to-r from-[#FF7EB6]/20 to-[#FFD166]/20 rounded-xl p-4 inline-block">
              <span className="text-[#1E2A78] font-semibold">
                ⚡ Only 6 free audits remaining this month
              </span>
            </div>
          </div>
          
          <div className="bg-white/15 backdrop-blur-lg rounded-2xl border border-white/20 p-8 shadow-lg">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[#333333] font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    className="w-full bg-white/20 backdrop-blur-lg border border-white/30 rounded-xl px-4 py-3 text-[#333333] placeholder-[#666] focus:outline-none focus:ring-2 focus:ring-[#7F5AF0] transition-all duration-300"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[#333333] font-medium mb-2">Email Address *</label>
                  <input
                    type="email"
                    className="w-full bg-white/20 backdrop-blur-lg border border-white/30 rounded-xl px-4 py-3 text-[#333333] placeholder-[#666] focus:outline-none focus:ring-2 focus:ring-[#7F5AF0] transition-all duration-300"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[#333333] font-medium mb-2">WhatsApp / Phone *</label>
                  <input
                    type="tel"
                    className="w-full bg-white/20 backdrop-blur-lg border border-white/30 rounded-xl px-4 py-3 text-[#333333] placeholder-[#666] focus:outline-none focus:ring-2 focus:ring-[#7F5AF0] transition-all duration-300"
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[#333333] font-medium mb-2">Website (if any)</label>
                  <input
                    type="url"
                    className="w-full bg-white/20 backdrop-blur-lg border border-white/30 rounded-xl px-4 py-3 text-[#333333] placeholder-[#666] focus:outline-none focus:ring-2 focus:ring-[#7F5AF0] transition-all duration-300"
                    placeholder="https://yourwebsite.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-[#333333] font-medium mb-2">Tell me about your business</label>
                <textarea
                  rows={4}
                  className="w-full bg-white/20 backdrop-blur-lg border border-white/30 rounded-xl px-4 py-3 text-[#333333] placeholder-[#666] focus:outline-none focus:ring-2 focus:ring-[#7F5AF0] transition-all duration-300 resize-none"
                  placeholder="What do you sell? What's your biggest challenge? What are your goals?"
                ></textarea>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-[#7F5AF0] to-[#1E2A78] text-white py-4 rounded-xl font-semibold text-lg hover:transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 animate-pulse"
                >
                  🚀 Claim My Free Audit & Consultation
                </button>
                <a
                  href="https://wa.me/917742074108"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-4 px-6 rounded-xl font-semibold hover:transform hover:-translate-y-2 hover:shadow-xl transition-all duration-300 animate-bounce"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Now
                </a>
              </div>
            </form>
            
            <div className="mt-8 text-center text-[#666] text-sm">
              <p>✅ No spam, ever. ✅ Free audit delivered in 48 hours. ✅ No obligations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-[#1E2A78] text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-[#7F5AF0] to-[#3DDAD7] bg-clip-text text-transparent">
                Abhishek Joseph
              </h3>
              <p className="text-white/80 mb-4">
                Certified Digital Marketer, Google Ads & SEO Specialist, Certified Website Developer
              </p>
              <div className="space-y-2">
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <Mail className="w-4 h-4" />
                  <a href="mailto:josephabhishek082@gmail.com" className="hover:text-[#3DDAD7] transition-colors">
                    josephabhishek082@gmail.com
                  </a>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <Phone className="w-4 h-4" />
                  <a href="tel:+917742074108" className="hover:text-[#3DDAD7] transition-colors">
                    +91 7742074108
                  </a>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-xl font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-white/80">
                <li>SEO Optimization</li>
                <li>Google & Meta Ads</li>
                <li>Website Development</li>
                <li>Business Growth Consulting</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-white/80">
                <li>
                  <button onClick={() => scrollToSection('hero')} className="hover:text-[#3DDAD7] transition-colors">
                    Home
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('services')} className="hover:text-[#3DDAD7] transition-colors">
                    Services
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('case-study')} className="hover:text-[#3DDAD7] transition-colors">
                    Case Study
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('contact')} className="hover:text-[#3DDAD7] transition-colors">
                    Contact
                  </button>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60">
            <p>&copy; 2025 Abhishek Joseph. All rights reserved. Built with precision for results.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/917742074108"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:transform hover:scale-110 transition-all duration-300 animate-bounce z-50"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
}

export default App;