import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  X, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Layers, 
  Palette, 
  Users, 
  Cpu, 
  ShieldCheck, 
  Smartphone, 
  Compass, 
  FileText,
  FileCheck,
  AlertTriangle,
  Lightbulb,
  ExternalLink
} from 'lucide-react';

export const UXCaseStudyModal: React.FC = () => {
  const { isUxCaseStudyOpen, setIsUxCaseStudyOpen, language } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'mental_model' | 'design_system' | 'personas' | 'accessibility'>('overview');

  if (!isUxCaseStudyOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#030712]/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="bg-[#0b1329] rounded-3xl shadow-2xl border border-white/10 w-full max-w-5xl overflow-hidden flex flex-col h-[92vh] text-slate-100"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#070d1e] via-[#0b1329] to-[#251908] text-white p-6 flex items-center justify-between shrink-0 border-b border-white/10">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#E6AF2E]/20 border border-[#E6AF2E]/40 flex items-center justify-center text-[#E6AF2E]">
              <Sparkles className="w-6 h-6 fill-[#E6AF2E]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 text-[10px] font-black uppercase tracking-wider bg-[#E6AF2E] text-slate-950 rounded font-sans">
                  UI/UX Competition Entry 2026
                </span>
                <span className="text-xs text-slate-400">Government of Maharashtra Redesign</span>
              </div>
              <h2 id="case-study-title" className="text-xl font-black text-white tracking-tight mt-0.5">
                Aaple Sarkar 2.0 — Design Thinking & System Architecture
              </h2>
            </div>
          </div>

          <button
            onClick={() => setIsUxCaseStudyOpen(false)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="bg-[#070d1e] text-slate-300 px-6 border-b border-white/10 flex items-center gap-2 overflow-x-auto shrink-0 text-xs font-semibold py-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 ${
              activeTab === 'overview' ? 'bg-[#E6AF2E] text-slate-950 font-bold' : 'hover:bg-white/5 text-slate-300'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>01. Problem & Challenge</span>
          </button>

          <button
            onClick={() => setActiveTab('mental_model')}
            className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 ${
              activeTab === 'mental_model' ? 'bg-[#E6AF2E] text-slate-950 font-bold' : 'hover:bg-white/5 text-slate-300'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>02. Mental Model Shift</span>
          </button>

          <button
            onClick={() => setActiveTab('personas')}
            className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 ${
              activeTab === 'personas' ? 'bg-[#E6AF2E] text-slate-950 font-bold' : 'hover:bg-white/5 text-slate-300'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>03. Citizen Archetypes</span>
          </button>

          <button
            onClick={() => setActiveTab('design_system')}
            className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 ${
              activeTab === 'design_system' ? 'bg-[#E6AF2E] text-slate-950 font-bold' : 'hover:bg-white/5 text-slate-300'
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span>04. Design Tokens & UI Kit</span>
          </button>

          <button
            onClick={() => setActiveTab('accessibility')}
            className={`px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 ${
              activeTab === 'accessibility' ? 'bg-[#E6AF2E] text-slate-950 font-bold' : 'hover:bg-white/5 text-slate-300'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>05. Accessibility & Trust</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8 text-slate-200">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="bg-[#E6AF2E]/10 border border-[#E6AF2E]/30 rounded-2xl p-5">
                <h3 className="font-bold text-[#E6AF2E] text-base mb-1">
                  The Core Design Challenge
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Transform Aaple Sarkar from a traditional, intimidating government information silo into a citizen-first digital public utility that empowers 120M+ residents of Maharashtra regardless of digital literacy or language barriers.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-rose-950/30 border border-rose-500/30">
                  <div className="flex items-center gap-2 text-rose-400 font-bold text-sm mb-3">
                    <AlertTriangle className="w-4 h-4 text-rose-400" />
                    <span>Current Portal Pain Points (Legacy 1.0)</span>
                  </div>
                  <ul className="text-xs text-slate-300 space-y-2.5">
                    <li className="flex items-start gap-2">
                      <span className="text-rose-400 font-bold">•</span>
                      <span><strong>Department Siloing:</strong> Citizens forced to know obscure ministerial hierarchies (e.g. knowing Domicile is under Revenue SDO).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-rose-400 font-bold">•</span>
                      <span><strong>Document Fatigue:</strong> Repeated upload of the exact same Aadhaar, photo, and electricity bills for every single application.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-rose-400 font-bold">•</span>
                      <span><strong>Opaque Status Codes:</strong> Cryptic statuses like "Sent to Desk 4" causing anxiety and physical visits to Tehsil offices.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-rose-400 font-bold">•</span>
                      <span><strong>Form Intimidation:</strong> 40-field single page tables with tiny fonts that break easily on mobile screens.</span>
                    </li>
                  </ul>
                </div>

                <div className="p-5 rounded-2xl bg-emerald-950/30 border border-emerald-500/30">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm mb-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Aaple Sarkar 2.0 Solution Strategy</span>
                  </div>
                  <ul className="text-xs text-slate-300 space-y-2.5">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span><strong>Goal-Oriented Discovery:</strong> "I Want To..." visual categories + 3-step Smart Guided Wizard.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span><strong>My Documents Wallet:</strong> Verified DigiLocker integration enabling 1-click document reuse across 280+ services.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span><strong>Human Visual Timeline:</strong> Multi-stage SLA tracker showing exact officer designation, health state, and expected completion date.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span><strong>Bilingual Micro-Wizards:</strong> Progressive disclosure with auto-save, inline validation, and voice-assisted input.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#070d1e] border border-white/10 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold text-sm text-[#E6AF2E]">Ready to test the interactive journey?</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Explore the prototype with full state simulation, certificate downloads, and voice search.</p>
                </div>
                <button
                  onClick={() => setIsUxCaseStudyOpen(false)}
                  className="px-5 py-2.5 bg-[#E6AF2E] hover:bg-[#F27D26] text-slate-950 font-bold text-xs rounded-xl shadow-sm shrink-0 transition"
                >
                  Return to Live Prototype
                </button>
              </div>
            </div>
          )}

          {activeTab === 'mental_model' && (
            <div className="space-y-6">
              <h3 className="font-bold text-lg text-white">
                The Fundamental Mental Model Shift
              </h3>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                    Legacy Workflow (Bureaucracy-Centric)
                  </span>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                    <span className="px-3 py-1.5 bg-white/5 rounded-lg border border-white/10 line-through text-slate-500">Department</span>
                    <span>→</span>
                    <span className="px-3 py-1.5 bg-white/5 rounded-lg border border-white/10 line-through text-slate-500">Sub-Department</span>
                    <span>→</span>
                    <span className="px-3 py-1.5 bg-white/5 rounded-lg border border-white/10 line-through text-slate-500">Service List</span>
                    <span>→</span>
                    <span className="px-3 py-1.5 bg-white/5 rounded-lg border border-white/10 line-through text-slate-500">Complex Form</span>
                    <span>→</span>
                    <span className="px-3 py-1.5 bg-white/5 rounded-lg border border-white/10 line-through text-slate-500">Uncertain Wait</span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#E6AF2E]/10 border-2 border-[#E6AF2E]/40 shadow-sm">
                  <span className="text-xs font-black uppercase tracking-wider text-[#E6AF2E] flex items-center gap-1.5 mb-3">
                    <Sparkles className="w-4 h-4 text-[#E6AF2E] fill-[#E6AF2E]" />
                    Aaple Sarkar 2.0 Workflow (Citizen-First)
                  </span>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-100">
                    <span className="px-3 py-1.5 bg-[#E6AF2E] text-slate-950 rounded-xl shadow-sm">1. I Need Something</span>
                    <span>→</span>
                    <span className="px-3 py-1.5 bg-[#0b1329] rounded-xl border border-[#E6AF2E]/40 shadow-sm">2. Smart Guided Finder</span>
                    <span>→</span>
                    <span className="px-3 py-1.5 bg-[#0b1329] rounded-xl border border-[#E6AF2E]/40 shadow-sm">3. 30s Eligibility & Readiness</span>
                    <span>→</span>
                    <span className="px-3 py-1.5 bg-[#0b1329] rounded-xl border border-[#E6AF2E]/40 shadow-sm">4. Auto-Fill & Wallet Attach</span>
                    <span>→</span>
                    <span className="px-3 py-1.5 bg-[#0b1329] rounded-xl border border-[#E6AF2E]/40 shadow-sm">5. Visual SLA Tracking</span>
                    <span>→</span>
                    <span className="px-3 py-1.5 bg-emerald-600 text-white rounded-xl shadow-sm">6. Stored QR Certificate</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-[#E6AF2E] font-bold text-sm mb-1">01. Service Discovery</div>
                  <p className="text-xs text-slate-300">
                    Citizens describe their life milestone (e.g. college admission, shop opening, farm crop loss) and the engine routes them directly to the exact statutory service.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-[#E6AF2E] font-bold text-sm mb-1">02. Zero Repeated Uploads</div>
                  <p className="text-xs text-slate-300">
                    My Documents Wallet leverages DigiLocker credentials. Once verified, Aadhaar, Caste, and 7/12 records are injected securely with zero re-scanning.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-[#E6AF2E] font-bold text-sm mb-1">03. Real-Time Accountability</div>
                  <p className="text-xs text-slate-300">
                    RTS Act SLA timer shows remaining days, active desk officer name and designation, with automated escalation to Appellate Authorities if delayed.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'personas' && (
            <div className="space-y-6">
              <h3 className="font-bold text-lg text-white">
                Citizen Personas & Adaptive UX
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl border border-white/10 bg-white/5 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🎓</span>
                    <div>
                      <h4 className="font-bold text-sm text-white">Aniket Shinde (18, Pune)</h4>
                      <p className="text-xs text-slate-400">First-time Engineering CAP Candidate</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Needs Income, Domicile, and NCL certificates under tight CAP round admission deadlines. High anxiety about document rejections.
                  </p>
                  <div className="pt-2 text-xs font-semibold text-[#E6AF2E] bg-[#E6AF2E]/10 p-2.5 rounded-xl border border-[#E6AF2E]/30">
                    ✨ Solution: "Document Readiness Score" + 3-day express SLA guarantee + direct MahaDBT scholarship linkage.
                  </div>
                </div>

                <div className="p-5 rounded-2xl border border-white/10 bg-white/5 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🌾</span>
                    <div>
                      <h4 className="font-bold text-sm text-white">Pandurang Gaikwad (52, Beed)</h4>
                      <p className="text-xs text-slate-400">Dryland Farmer & Landholder</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Operates primarily on budget smartphone with 3G/4G connectivity. Prefers Marathi Devanagari and voice commands.
                  </p>
                  <div className="pt-2 text-xs font-semibold text-[#E6AF2E] bg-[#E6AF2E]/10 p-2.5 rounded-xl border border-[#E6AF2E]/30">
                    ✨ Solution: Voice Search in Marathi ("१ रुपयात पीक विमा"), 1-click ₹1 UPI payment, and nearby Sewa Kendra locator.
                  </div>
                </div>

                <div className="p-5 rounded-2xl border border-white/10 bg-white/5 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">👨‍🦳</span>
                    <div>
                      <h4 className="font-bold text-sm text-white">Vimalabai Joshi (68, Nashik)</h4>
                      <p className="text-xs text-slate-400">Senior Citizen / Pensioner</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Requires Senior Citizen Smart Card for free ST bus travel. Struggles with small text and complex dropdown trees.
                  </p>
                  <div className="pt-2 text-xs font-semibold text-[#E6AF2E] bg-[#E6AF2E]/10 p-2.5 rounded-xl border border-[#E6AF2E]/30">
                    ✨ Solution: A++ Large Text mode, High Contrast toggle, and text-to-speech page reader.
                  </div>
                </div>

                <div className="p-5 rounded-2xl border border-white/10 bg-white/5 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🏪</span>
                    <div>
                      <h4 className="font-bold text-sm text-white">Pooja Kadam (29, Mumbai)</h4>
                      <p className="text-xs text-slate-400">Retail & Boutique Entrepreneur</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Opening a bakery in Dadar; needs Gumasta license within 24 hours to open a current bank account and POS machine.
                  </p>
                  <div className="pt-2 text-xs font-semibold text-[#E6AF2E] bg-[#E6AF2E]/10 p-2.5 rounded-xl border border-[#E6AF2E]/30">
                    ✨ Solution: Instant Intimation Certificate with QR validation and direct WhatsApp PDF receipt.
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'design_system' && (
            <div className="space-y-6">
              <h3 className="font-bold text-lg text-white">
                Design System Tokens & Foundations
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-sm text-white mb-3 flex items-center gap-2">
                    <Palette className="w-4 h-4 text-[#E6AF2E]" />
                    <span>Color Palette Hierarchy</span>
                  </h4>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#070d1e] text-white border border-white/10 font-mono">
                      <span>Sophisticated Midnight (#030712)</span>
                      <span className="text-slate-400">Deep Base Canvas</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#E6AF2E] text-slate-950 font-mono font-bold">
                      <span>Chhatrapati Saffron / Amber (#E6AF2E)</span>
                      <span>Primary Accent & Focus</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#F27D26] text-white font-mono font-bold">
                      <span>Heritage Orange (#F27D26)</span>
                      <span>Hover & Vibrant Accents</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-600 text-white font-mono">
                      <span>RTS Verified Emerald (#059669)</span>
                      <span>Approved Status & DigiLocker</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-sm text-white mb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#E6AF2E]" />
                    <span>Typography Pairings</span>
                  </h4>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3 text-xs">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">English Headings & Body</span>
                      <div className="font-sans text-sm font-bold text-white">Plus Jakarta Sans (Variable 400-800)</div>
                      <p className="text-slate-300 text-[11px]">Geometric balance, high legibility on 360px mobile viewports.</p>
                    </div>
                    <div className="pt-2 border-t border-white/10">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Marathi Devanagari Script</span>
                      <div className="font-sans text-sm font-bold text-white">Mukta Devanagari (मुक्त मराठी)</div>
                      <p className="text-slate-300 text-[11px]">Engineered for optimal conjunct and matra rendering on modern displays.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs">
                <h4 className="font-bold text-white mb-1">Spatial Rhythms & Border Radii Rules:</h4>
                <p className="text-slate-300 leading-relaxed">
                  Container outer padding strictly adheres to mathematical 16px/24px step scales. Interactive cards are capped at 12–16px radius, avoiding generic extreme pill nesting. High contrast ratios pass WCAG 2.1 AA (4.5:1 minimum contrast for all body text).
                </p>
              </div>
            </div>
          )}

          {activeTab === 'accessibility' && (
            <div className="space-y-6">
              <h3 className="font-bold text-lg text-white">
                Inclusive Design & Accessibility Compliance
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 space-y-1 text-xs">
                  <div className="font-bold text-emerald-400 flex items-center gap-1.5 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Dynamic Font Scalability (A− to A++)</span>
                  </div>
                  <p className="text-slate-300">
                    CSS variable `--app-font-scale` scales the entire application's rem baseline from 90% up to 130% without layout disruption.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 space-y-1 text-xs">
                  <div className="font-bold text-emerald-400 flex items-center gap-1.5 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Pure High-Contrast Mode</span>
                  </div>
                  <p className="text-slate-300">
                    Instant one-click transformation to true monochrome high contrast for citizens with low vision or cataracts.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 space-y-1 text-xs">
                  <div className="font-bold text-emerald-400 flex items-center gap-1.5 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Voice Search & Web Speech Engine</span>
                  </div>
                  <p className="text-slate-300">
                    Built-in bilingual speech recognition supporting Marathi and Indian English natural language intent mapping.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 space-y-1 text-xs">
                  <div className="font-bold text-emerald-400 flex items-center gap-1.5 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Keyboard Navigation & Screen Reader</span>
                  </div>
                  <p className="text-slate-300">
                    Full focus ring indicators, accessible ARIA attributes, semantic headings, and skip-to-content capabilities.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#070d1e] border border-white/10 text-white text-xs space-y-2">
                <div className="font-bold text-[#E6AF2E] text-sm">
                  Competition Summary Note
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Aaple Sarkar 2.0 is built not merely as a graphical cosmetic reskin, but as an empathetic, production-feasible operating system for Maharashtra's governance. Every interaction is grounded in real statutory acts (Maharashtra Right to Public Services Act 2015, IT Act 2000, Aadhaar Act 2016).
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#070d1e] border-t border-white/10 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-400 font-medium">
            Designed for National UI/UX Excellence • 2026 Edition
          </span>
          <button
            onClick={() => setIsUxCaseStudyOpen(false)}
            className="px-6 py-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl shadow-sm transition border border-white/10"
          >
            Close Case Study
          </button>
        </div>
      </div>
    </div>
  );
};
