"use client";

import { useState, useEffect } from "react";
import {
  BarChart3,
  Users,
  TrendingUp,
  MapPin,
  Clock,
  Brain,
  LineChart,
  ChevronRight,
  Check,
  Zap,
  ArrowRight,
  Youtube,
  Heart,
  Star,
} from "lucide-react";

// ── NavBar ────────────────────────────────────────────────────────────────
function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "#1e293b" : "transparent",
        borderBottom: scrolled ? "1px solid #334155" : "1px solid transparent",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="text-xl font-bold" style={{ color: "#8b5cf6" }}>
          AudienceIQ
        </span>
        <div className="hidden md:flex items-center gap-8 text-sm" style={{ color: "#94a3b8" }}>
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          <a href="#how" className="hover:text-white transition-colors">For Creators</a>
          <button className="px-4 py-2 rounded-lg border transition-colors" style={{ borderColor: "#334155", color: "#94a3b8" }}
            onClick={() => alert("Login flow coming soon")}>
            Login
          </button>
          <button className="px-4 py-2 rounded-lg font-medium transition-all" style={{ background: "#8b5cf6", color: "#fff" }}
            onClick={() => document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" })}>
            Try Free
          </button>
        </div>
        <button className="md:hidden" style={{ color: "#94a3b8" }}
          onClick={() => document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" })}>
          <Zap size={20} />
        </button>
      </div>
    </nav>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm" style={{ background: "#1e293b", color: "#06b6d4", border: "1px solid #334155" }}>
          <Zap size={14} />
          Now supporting TikTok analytics
        </div>
        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6" style={{ color: "#f8fafc" }}>
          Know your audience.<br />
          <span style={{ color: "#8b5cf6" }}>Actually know them.</span>
        </h1>
        <p className="text-xl mb-10" style={{ color: "#94a3b8", maxWidth: "600px", margin: "0 auto 2.5rem" }}>
          AudienceIQ connects to YouTube and TikTok to reveal who's watching, when they watch, and what keeps them watching. Data-driven growth, finally.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:opacity-90" style={{ background: "#8b5cf6", color: "#fff" }}>
            Start Free — No Card Needed
          </button>
          <button className="px-8 py-4 rounded-xl font-semibold text-lg border transition-all hover:border-violet-500" style={{ borderColor: "#334155", color: "#f8fafc" }}>
            Watch Demo
          </button>
        </div>
      </div>
    </section>
  );
}

// ── Analytics Preview ─────────────────────────────────────────────────────
function AnalyticsPreview() {
  return (
    <section className="px-6 pb-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-3" style={{ color: "#f8fafc" }}>Your Audience, Unlocked</h2>
          <p style={{ color: "#94a3b8" }}>A glimpse inside your creator dashboard</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Pie chart */}
          <div className="p-6 rounded-2xl" style={{ background: "#1e293b", border: "1px solid #334155" }}>
            <p className="text-sm font-medium mb-4" style={{ color: "#94a3b8" }}>Audience Gender</p>
            <div className="flex items-center gap-4">
              <div className="relative w-24 h-24">
                <svg viewBox="0 0 36 36" className="w-full h-full">
                  <circle cx="18" cy="18" r="14" fill="none" stroke="#334155" strokeWidth="4" />
                  <circle cx="18" cy="18" r="14" fill="none" stroke="#8b5cf6" strokeWidth="4"
                    strokeDasharray="55 100" strokeDashoffset="0" strokeLinecap="round" />
                  <circle cx="18" cy="18" r="14" fill="none" stroke="#06b6d4" strokeWidth="4"
                    strokeDasharray="25 100" strokeDashoffset="-55" strokeLinecap="round" />
                  <circle cx="18" cy="18" r="14" fill="none" stroke="#10b981" strokeWidth="4"
                    strokeDasharray="20 100" strokeDashoffset="-80" strokeLinecap="round" />
                </svg>
              </div>
              <div className="space-y-2">
                {[["Male", "#8b5cf6", "55%"], ["Female", "#06b6d4", "25%"], ["Other", "#10b981", "20%"]].map(([label, color, pct]) => (
                  <div key={label as string} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: color as string }} />
                    <span className="text-sm" style={{ color: "#94a3b8" }}>{label} {pct}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Heatmap */}
          <div className="p-6 rounded-2xl" style={{ background: "#1e293b", border: "1px solid #334155" }}>
            <p className="text-sm font-medium mb-4" style={{ color: "#94a3b8" }}>Watch Time Heatmap</p>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: 35 }).map((_, i) => {
                const intensity = [0.2, 0.4, 0.6, 0.8, 1.0, 0.7, 0.3, 0.5, 0.9, 0.4, 0.6, 1.0, 0.8, 0.3,
                  0.7, 0.5, 0.4, 0.8, 0.6, 0.2, 0.9, 0.4, 0.7, 1.0, 0.5, 0.3, 0.8, 0.6, 0.2, 0.4, 0.9, 0.7, 0.5, 0.3, 0.6];
                return (
                  <div key={i} className="w-6 h-6 rounded-sm" style={{ background: `rgba(139,92,246,${intensity[i]})` }} />
                );
              })}
            </div>
            <p className="text-xs mt-3" style={{ color: "#94a3b8" }}>Peak: Fri–Sat 8–11 PM</p>
          </div>
          {/* Top content */}
          <div className="p-6 rounded-2xl" style={{ background: "#1e293b", border: "1px solid #334155" }}>
            <p className="text-sm font-medium mb-4" style={{ color: "#94a3b8" }}>Top Content</p>
            <div className="space-y-3">
              {[
                { title: "How I Ranked #1", views: "2.1M", retention: "78%" },
                { title: "Day in My Life", views: "890K", retention: "71%" },
                { title: "Setup Tour 2026", views: "540K", retention: "65%" },
              ].map(({ title, views, retention }) => (
                <div key={title} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#f8fafc" }}>{title}</p>
                    <p className="text-xs" style={{ color: "#94a3b8" }}>{views} views</p>
                  </div>
                  <span className="text-sm font-bold" style={{ color: "#10b981" }}>{retention}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Features ──────────────────────────────────────────────────────────────
const FEATURES = [
  { icon: Users, title: "Demographic Breakdown", desc: "Age, gender, and device breakdown for every piece of content you make." },
  { icon: Clock, title: "Watch Time Patterns", desc: "Know exactly when your audience is online — plan your posting for maximum reach." },
  { icon: TrendingUp, title: "Content Retention Analysis", desc: "See exactly where viewers drop off and which hooks keep them watching." },
  { icon: MapPin, title: "Geographic Insights", desc: "Discover which countries and cities drive your biggest audiences." },
  { icon: Brain, title: "Audience Growth Prediction", desc: "AI-powered forecasts of subscriber trends based on your content cadence." },
  { icon: LineChart, title: "Competitor Audience Comparison", desc: "See who's watching your competitors — and how to steal their audience." },
];

function Features() {
  return (
    <section id="features" className="px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-4" style={{ color: "#f8fafc" }}>Everything you need to grow</h2>
          <p className="text-lg" style={{ color: "#94a3b8" }}>Built for creators who take their audience seriously</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="p-6 rounded-2xl transition-all hover:-translate-y-1 cursor-pointer"
              style={{ background: "#1e293b", border: "1px solid #334155" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: "rgba(139,92,246,0.15)" }}>
                <Icon size={22} style={{ color: "#8b5cf6" }} />
              </div>
              <h3 className="font-semibold text-lg mb-2" style={{ color: "#f8fafc" }}>{title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── How It Works ───────────────────────────────────────────────────────────
function HowItWorks() {
  const steps = [
    { n: "01", icon: Users, title: "Connect Your Channel", desc: "Link your YouTube or TikTok account in one click. We never store your credentials." },
    { n: "02", icon: Brain, title: "AI Analyzes Everything", desc: "Our models process thousands of data points — demographics, behaviour, retention, trends." },
    { n: "03", icon: TrendingUp, title: "Get Actionable Insights", desc: "Receive clear, specific recommendations. What to post, when to post, who to target." },
  ];
  return (
    <section id="how" className="px-6 py-24" style={{ background: "#1e293b" }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-4" style={{ color: "#f8fafc" }}>Three steps to clarity</h2>
          <p style={{ color: "#94a3b8" }}>Up and running in under 2 minutes</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map(({ n, icon: Icon, title, desc }) => (
            <div key={n} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-5" style={{ background: "rgba(139,92,246,0.15)", border: "2px solid #8b5cf6" }}>
                <span className="text-xl font-bold" style={{ color: "#8b5cf6" }}>{n}</span>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: "rgba(6,182,212,0.15)" }}>
                <Icon size={22} style={{ color: "#06b6d4" }} />
              </div>
              <h3 className="font-semibold text-lg mb-2" style={{ color: "#f8fafc" }}>{title}</h3>
              <p className="text-sm" style={{ color: "#94a3b8" }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Stats Bar ──────────────────────────────────────────────────────────────
function StatsBar() {
  const stats = [
    { value: "48K+", label: "Creators", icon: Users },
    { value: "2.4B", label: "Data Points Analyzed", icon: BarChart3 },
    { value: "94%", label: "Retention Lift (avg)", icon: TrendingUp },
    { value: "4.9★", label: "Creator Rating", icon: Star },
  ];
  return (
    <section className="px-6 py-16 border-y" style={{ borderColor: "#334155" }}>
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map(({ value, label, icon: Icon }) => (
          <div key={label} className="text-center">
            <Icon size={24} className="mx-auto mb-3" style={{ color: "#8b5cf6" }} />
            <div className="text-3xl font-bold mb-1" style={{ color: "#f8fafc" }}>{value}</div>
            <div className="text-sm" style={{ color: "#94a3b8" }}>{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Testimonials ────────────────────────────────────────────────────────────
function Testimonials() {
  const testimonials = [
    {
      name: "Maya Chen",
      handle: "@mayacreates",
      quote: "I finally stopped guessing. AudienceIQ showed me my core demo was 18–24 in the US — I pivoted my content and hit 500K subs in 6 months.",
      growth: "+312% subs in 6mo",
    },
    {
      name: "Darius Okafor",
      handle: "@dariusvlogs",
      quote: "The retention analysis is worth the price alone. I cut my videos by 40% after seeing where people dropped off. Views doubled.",
      growth: "+89% avg retention",
    },
    {
      name: "Sofia Reyes",
      handle: "@sofiastyle",
      quote: "Didn't realise my audience was mostly in Brazil. Now I post in Portuguese sometimes. My LatAm reach tripled.",
      growth: "+210% LatAm reach",
    },
  ];
  return (
    <section className="px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-4" style={{ color: "#f8fafc" }}>Creators who know their numbers</h2>
          <p style={{ color: "#94a3b8" }}>Real results from real creators</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(({ name, handle, quote, growth }) => (
            <div key={handle} className="p-6 rounded-2xl flex flex-col" style={{ background: "#1e293b", border: "1px solid #334155" }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: "#8b5cf6", color: "#fff" }}>
                  {name[0]}
                </div>
                <div>
                  <p className="font-medium text-sm" style={{ color: "#f8fafc" }}>{name}</p>
                  <p className="text-xs" style={{ color: "#94a3b8" }}>{handle}</p>
                </div>
              </div>
              <p className="text-sm flex-1 mb-4 leading-relaxed" style={{ color: "#94a3b8" }}>&ldquo;{quote}&rdquo;</p>
              <div className="flex items-center gap-2 pt-4 border-t" style={{ borderColor: "#334155" }}>
                <TrendingUp size={14} style={{ color: "#10b981" }} />
                <span className="text-sm font-semibold" style={{ color: "#10b981" }}>{growth}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Pricing ────────────────────────────────────────────────────────────────
function Pricing() {
  const tiers = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      desc: "Start exploring your YouTube data",
      features: ["YouTube analytics (basic)", "Demographic overview", "Top 5 content insights", "7-day data history"],
      cta: "Get Started",
      primary: false,
    },
    {
      name: "Starter",
      price: "$15",
      period: "/month",
      desc: "Full picture of your audience",
      features: ["YouTube + TikTok analytics", "Full demographic breakdown", "Watch time heatmaps", "30-day data history", "Content retention scores", "Geographic insights"],
      cta: "Start Starter",
      primary: true,
    },
    {
      name: "Growth",
      price: "$39",
      period: "/month",
      desc: "AI-powered predictions and export",
      features: ["Everything in Starter", "Audience growth prediction", "Competitor audience comparison", "Data export (CSV)", "Priority support", "Custom alerts"],
      cta: "Go Growth",
      primary: false,
    },
  ];
  return (
    <section id="pricing" className="px-6 py-24" style={{ background: "#1e293b" }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-4" style={{ color: "#f8fafc" }}>Simple, transparent pricing</h2>
          <p style={{ color: "#94a3b8" }}>Start free, scale when you're ready</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map(({ name, price, period, desc, features, cta, primary }) => (
            <div key={name} className="p-6 rounded-2xl flex flex-col" style={{
              background: primary ? "rgba(139,92,246,0.08)" : "#0f172a",
              border: primary ? "2px solid #8b5cf6" : "1px solid #334155",
            }}>
              <p className="font-semibold mb-1" style={{ color: primary ? "#8b5cf6" : "#f8fafc" }}>{name}</p>
              <div className="flex items-end gap-1 mb-2">
                <span className="text-4xl font-bold" style={{ color: "#f8fafc" }}>{price}</span>
                <span className="text-sm mb-2" style={{ color: "#94a3b8" }}>{period}</span>
              </div>
              <p className="text-sm mb-5" style={{ color: "#94a3b8" }}>{desc}</p>
              <ul className="space-y-2 flex-1 mb-6">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm" style={{ color: "#94a3b8" }}>
                    <Check size={14} style={{ color: "#10b981", flexShrink: 0 }} />
                    {f}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-xl font-semibold transition-all" style={{
                background: primary ? "#8b5cf6" : "transparent",
                color: primary ? "#fff" : "#94a3b8",
                border: primary ? "none" : "1px solid #334155",
              }}>
                {cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA ────────────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section id="cta" className="px-6 py-24">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: "#f8fafc" }}>
          Stop guessing who watches.<br />
          <span style={{ color: "#8b5cf6" }}>Start knowing.</span>
        </h2>
        <p className="text-lg mb-10" style={{ color: "#94a3b8" }}>
          Join 48,000+ creators who finally understand their audience. Free to start, no credit card required.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:opacity-90 flex items-center justify-center gap-2" style={{ background: "#8b5cf6", color: "#fff" }}>
            Connect Your Channel <ArrowRight size={18} />
          </button>
          <div className="flex items-center justify-center gap-2" style={{ color: "#94a3b8" }}>
            <Youtube size={20} />
            <span className="text-sm">YouTube</span>
            <span style={{ color: "#334155" }}>|</span>
            <Heart size={16} />
            <span className="text-sm">TikTok</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Footer ─────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="px-6 py-16 border-t" style={{ borderColor: "#334155" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div>
            <p className="font-bold mb-4" style={{ color: "#8b5cf6" }}>AudienceIQ</p>
            <p className="text-sm" style={{ color: "#94a3b8" }}>Deep audience analytics for YouTube and TikTok creators.</p>
          </div>
          <div>
            <p className="font-medium mb-4 text-sm" style={{ color: "#f8fafc" }}>Product</p>
            <ul className="space-y-2 text-sm" style={{ color: "#94a3b8" }}>
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
            </ul>
          </div>
          <div>
            <p className="font-medium mb-4 text-sm" style={{ color: "#f8fafc" }}>Resources</p>
            <ul className="space-y-2 text-sm" style={{ color: "#94a3b8" }}>
              <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Creator Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API</a></li>
            </ul>
          </div>
          <div>
            <p className="font-medium mb-4 text-sm" style={{ color: "#f8fafc" }}>Company</p>
            <ul className="space-y-2 text-sm" style={{ color: "#94a3b8" }}>
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t gap-4" style={{ borderColor: "#334155" }}>
          <p className="text-sm" style={{ color: "#94a3b8" }}>© 2026 AudienceIQ. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-sm hover:text-white transition-colors" style={{ color: "#94a3b8" }}>Twitter</a>
            <a href="#" className="text-sm hover:text-white transition-colors" style={{ color: "#94a3b8" }}>YouTube</a>
            <a href="#" className="text-sm hover:text-white transition-colors" style={{ color: "#94a3b8" }}>Discord</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <main>
      <NavBar />
      <Hero />
      <AnalyticsPreview />
      <Features />
      <HowItWorks />
      <StatsBar />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
