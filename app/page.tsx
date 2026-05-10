"use client";

import { useState } from "react";
import {
  Menu,
  X,
  Play,
  ChevronDown,
  ChevronUp,
  Check,
  Video,
  FileText,
  Bot,
  Users,
  Search,
  Calendar,
  ArrowRight,
  Sparkles,
  Star,
} from "lucide-react";

// ── Navbar ──────────────────────────────────────────────────────────────────

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#292524] bg-black/60 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#a855f7] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-[#fafafa]">FacelessAcademy</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#curriculum" className="text-[#a8a29e] hover:text-[#fafafa] text-sm font-medium transition-colors">Curriculum</a>
            <a href="#testimonials" className="text-[#a8a29e] hover:text-[#fafafa] text-sm font-medium transition-colors">Success Stories</a>
            <a href="#pricing" className="text-[#a8a29e] hover:text-[#fafafa] text-sm font-medium transition-colors">Pricing</a>
            <a href="#pricing" className="bg-[#a855f7] hover:bg-[#9333ea] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
              Join Academy
            </a>
          </div>
          <button className="md:hidden text-[#fafafa]" onClick={() => setOpen(!open)}>
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden bg-[#1c1917] border-t border-[#292524] px-4 py-4 flex flex-col gap-4">
          <a href="#curriculum" className="text-[#a8a29e] hover:text-[#fafafa] text-sm font-medium">Curriculum</a>
          <a href="#testimonials" className="text-[#a8a29e] hover:text-[#fafafa] text-sm font-medium">Success Stories</a>
          <a href="#pricing" className="text-[#a8a29e] hover:text-[#fafafa] text-sm font-medium">Pricing</a>
          <a href="#pricing" className="bg-[#a855f7] text-white px-4 py-2 rounded-lg text-sm font-semibold text-center">Join Academy</a>
        </div>
      )}
    </nav>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-[#1c1917] border border-[#292524] rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse" />
          <span className="text-[#a8a29e] text-sm">1,200+ creators already enrolled</span>
        </div>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#fafafa] leading-tight mb-6">
          Build a faceless YouTube empire{" "}
          <span className="text-[#a855f7]">from your laptop</span>
        </h1>
        <p className="text-lg sm:text-xl text-[#a8a29e] max-w-2xl mx-auto mb-10">
          The complete system for launching AI-powered YouTube channels — from niche research to your first 100K subscribers.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#pricing" className="inline-flex items-center justify-center gap-2 bg-[#a855f7] hover:bg-[#9333ea] text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all hover:shadow-[0_0_30px_rgba(168,85,247,0.4)]">
            Join the Academy
            <ArrowRight className="w-5 h-5" />
          </a>
          <a href="#curriculum" className="inline-flex items-center justify-center gap-2 border border-white/20 hover:bg-white/10 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all">
            <Play className="w-5 h-5" />
            See Curriculum
          </a>
        </div>
      </div>
    </section>
  );
}

// ── Course Preview ────────────────────────────────────────────────────────────

const modules = [
  {
    num: "01",
    title: "Niche Selection",
    desc: "Find profitable, low-competition niches that AI tools can dominate.",
    lessons: ["Market gap analysis framework", "Competitor channel mapping", "Profitability scoring model", "3 niche selection case studies"],
  },
  {
    num: "02",
    title: "Script Systems",
    desc: "AI-powered script templates and workflows that scale content production.",
    lessons: ["The 5-minute script framework", "AI writing prompts library", "Angle-of-attack method", "Batch script production system"],
  },
  {
    num: "03",
    title: "AI Production Stack",
    desc: "The exact tools and software stack used by top faceless creators.",
    lessons: ["AI voice-over tools ranked", "Video generation software", "Thumbnail AI tools", "Complete tool stack cheatsheet"],
  },
  {
    num: "04",
    title: "Video Assembly",
    desc: "Editing, voicing, and assembling faceless videos at scale.",
    lessons: ["Premiere Pro templates for faceless", "AI dubbing workflow", "B-roll automation strategy", "Quality control checklist"],
  },
  {
    num: "05",
    title: "SEO & Growth",
    desc: "Ranking, thumbnails, and click-through optimization for organic growth.",
    lessons: ["Title formulas that 3x CTR", "Thumbnail design system", "Tag optimization guide", "Algorithm forecasting method"],
  },
  {
    num: "06",
    title: "Monetization",
    desc: "Ad revenue, sponsorships, and digital products — turning views to income.",
    lessons: ["YouTube Partner Program unlock path", "Sponsorship cold outreach template", "Digital product blueprint", "Revenue diversification strategy"],
  },
];

function ModuleItem({ m }: { m: typeof modules[0] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-[#292524] rounded-xl bg-[#1c1917] overflow-hidden">
      <button
        className="w-full flex items-center gap-4 p-5 text-left hover:bg-white/5 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <span className="text-[#a855f7] font-mono text-sm font-bold w-8">{m.num}</span>
        <div className="flex-1">
          <h3 className="text-[#fafafa] font-semibold text-base">{m.title}</h3>
          <p className="text-[#a8a29e] text-sm mt-1">{m.desc}</p>
        </div>
        {open ? <ChevronUp className="w-5 h-5 text-[#a8a29e]" /> : <ChevronDown className="w-5 h-5 text-[#a8a29e]" />}
      </button>
      {open && (
        <div className="border-t border-[#292524] px-5 py-4 bg-black/20">
          <ul className="space-y-2">
            {m.lessons.map((l, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-[#a8a29e]">
                <Check className="w-4 h-4 text-[#22c55e] shrink-0" />
                {l}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function CoursePreview() {
  return (
    <section id="preview" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-[#a855f7] text-sm font-semibold uppercase tracking-widest">Course Curriculum</span>
          <h2 className="text-4xl font-bold text-[#fafafa] mt-3">6 modules. Complete system.</h2>
          <p className="text-[#a8a29e] mt-3 max-w-xl mx-auto">From zero to monetized — every step, covered.</p>
        </div>
        <div className="space-y-3">
          {modules.map((m) => (
            <ModuleItem key={m.num} m={m} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Features Grid ─────────────────────────────────────────────────────────────

const features = [
  { icon: Video, title: "Step-by-Step Video Lessons", desc: "Crystal-clear HD video guides that hold your hand from concept to upload." },
  { icon: FileText, title: "Done-For-You Templates", desc: "Script templates, title formulas, and thumbnail PSDs ready to use." },
  { icon: Bot, title: "AI Tool Bonuses", desc: "$500+ worth of exclusive deals and bonuses on the best AI tools." },
  { icon: Users, title: "Private Discord Community", desc: "1,200+ creators sharing wins, feedback, and strategy in real-time." },
  { icon: Search, title: "Niche Research Framework", desc: "A battle-tested framework for finding low-competition, high-margin niches." },
  { icon: Calendar, title: "6-Week Launch Plan", desc: "A week-by-week action plan to go from zero to your first published video." },
];

function Features() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#1c1917]/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest">Everything You Need</span>
          <h2 className="text-4xl font-bold text-[#fafafa] mt-3">Built for creators who mean business</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <div key={f.title} className="bg-[#1c1917] border border-[#292524] rounded-xl p-6 hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-900/20 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-[#a855f7]/20 flex items-center justify-center mb-4">
                <f.icon className="w-6 h-6 text-[#a855f7]" />
              </div>
              <h3 className="text-[#fafafa] font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-[#a8a29e] text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Stats Bar ─────────────────────────────────────────────────────────────────

function StatsBar() {
  return (
    <section className="py-14 border-y border-[#292524] bg-[#1c1917]/30">
      <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
        <div>
          <div className="text-5xl font-bold text-[#a855f7]">1,200+</div>
          <div className="text-[#a8a29e] mt-2">Students enrolled</div>
        </div>
        <div>
          <div className="text-5xl font-bold text-[#22c55e]">$2.4M+</div>
          <div className="text-[#a8a29e] mt-2">Revenue by students</div>
        </div>
        <div>
          <div className="text-5xl font-bold text-[#f97316]">96%</div>
          <div className="text-[#a8a29e] mt-2">Course completion rate</div>
        </div>
      </div>
    </section>
  );
}

// ── Testimonials ───────────────────────────────────────────────────────────────

const testimonials = [
  {
    name: "Marcus Chen",
    handle: "@marcus_faceless",
    result: "0 → 48K subscribers in 7 months",
    avatar: "MC",
    text: "I was skeptical at first — I had tried other courses that were all talk. FacelessAcademy gave me a complete system. The script templates alone saved me weeks of work.",
  },
  {
    name: "Priya Nair",
    handle: "@priya_niche",
    result: "First video to 100K views in 30 days",
    avatar: "PN",
    text: "The niche framework is gold. I found a gap in the education space that nobody was covering. My second video hit the trending page. I'm on track to hit 100K subs by end of year.",
  },
  {
    name: "Jake Thompson",
    handle: "@jake_builds",
    result: "Monetized in 11 weeks, $2.4K/mo",
    avatar: "JT",
    text: "The 6-week launch plan kept me accountable. I launched my first video in week 3 and was approved for the YouTube Partner Program in week 11. This course pays for itself.",
  },
];

function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-[#a855f7] text-sm font-semibold uppercase tracking-widest">Success Stories</span>
          <h2 className="text-4xl font-bold text-[#fafafa] mt-3">Real results from real creators</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-[#1c1917] border border-[#292524] rounded-xl p-6 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#a855f7] flex items-center justify-center text-white font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-[#fafafa] font-semibold text-sm">{t.name}</div>
                  <div className="text-[#a8a29e] text-xs">{t.handle}</div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-[#f97316] text-[#f97316]" />
                ))}
              </div>
              <p className="text-[#a8a29e] text-sm leading-relaxed italic">"{t.text}"</p>
              <div className="mt-auto pt-3 border-t border-[#292524]">
                <span className="text-[#22c55e] text-xs font-semibold">{t.result}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Pricing ───────────────────────────────────────────────────────────────────

const plans = [
  {
    name: "Standard",
    price: "$149",
    badge: null,
    desc: "Perfect for creators just starting out.",
    features: [
      "All 6 course modules",
      "Done-for-you script templates",
      "AI tool bonus list",
      "Niche research framework",
      "6-week launch plan",
    ],
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Premium",
    price: "$299",
    badge: "Most Popular",
    desc: "For creators serious about growth.",
    features: [
      "Everything in Standard",
      "Private Discord access",
      "Monthly group coaching calls",
      "Priority support",
      "Exclusive tool deals",
    ],
    cta: "Go Premium",
    highlight: true,
  },
  {
    name: "VIP",
    price: "$499",
    badge: null,
    desc: "For those who want the fastest results.",
    features: [
      "Everything in Premium",
      "3 x 1-on-1 strategy calls",
      "Personal channel audit",
      "Custom thumbnail templates",
      "Direct access to instructors",
    ],
    cta: "Go VIP",
    highlight: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#1c1917]/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest">Pricing</span>
          <h2 className="text-4xl font-bold text-[#fafafa] mt-3">Invest in your channel — one-time payment</h2>
          <p className="text-[#a8a29e] mt-3">No subscriptions. No hidden fees. Pay once, access forever.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-2xl p-6 flex flex-col gap-5 ${
                p.highlight
                  ? "bg-[#1c1917] border-2 border-[#a855f7] shadow-[0_0_40px_rgba(168,85,247,0.15)] scale-[1.02]"
                  : "bg-[#1c1917] border border-[#292524]"
              }`}
            >
              {p.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-[#a855f7] text-white text-xs font-bold px-4 py-1 rounded-full">
                    {p.badge}
                  </span>
                </div>
              )}
              <div>
                <h3 className="text-[#fafafa] font-bold text-xl">{p.name}</h3>
                <p className="text-[#a8a29e] text-sm mt-1">{p.desc}</p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-bold text-[#fafafa]">{p.price}</span>
                <span className="text-[#a8a29e] text-sm">one-time</span>
              </div>
              <ul className="space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[#a8a29e]">
                    <Check className="w-4 h-4 text-[#22c55e] shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`mt-auto text-center px-6 py-3 rounded-xl font-semibold text-base transition-all ${
                  p.highlight
                    ? "bg-[#a855f7] hover:bg-[#9333ea] text-white hover:shadow-[0_0_30px_rgba(168,85,247,0.4)]"
                    : "bg-[#292524] hover:bg-[#3f3d3b] text-[#fafafa]"
                }`}
              >
                {p.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA Banner ────────────────────────────────────────────────────────────────

function CTABanner() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center">
        <div className="bg-gradient-to-br from-[#a855f7] to-[#7c3aed] rounded-2xl p-10 sm:p-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to build your channel?</h2>
          <p className="text-white/80 text-lg mb-8">
            Join 1,200+ creators inside FacelessAcademy today. Your faceless empire starts with one decision.
          </p>
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 bg-white text-[#7c3aed] hover:bg-gray-100 font-bold px-8 py-4 rounded-xl text-lg transition-all hover:shadow-xl"
          >
            Start Your Journey
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="border-t border-[#292524] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#a855f7] flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-[#fafafa]">FacelessAcademy</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#" className="text-[#a8a29e] hover:text-[#fafafa] text-sm transition-colors">Privacy Policy</a>
          <a href="#" className="text-[#a8a29e] hover:text-[#fafafa] text-sm transition-colors">Terms of Service</a>
          <a href="#" className="text-[#a8a29e] hover:text-[#fafafa] text-sm transition-colors">Contact</a>
        </div>
        <span className="text-[#a8a29e] text-sm">&copy; 2026 FacelessAcademy. All rights reserved.</span>
      </div>
    </footer>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <CoursePreview />
      <Features />
      <StatsBar />
      <Testimonials />
      <Pricing />
      <CTABanner />
      <Footer />
    </main>
  );
}