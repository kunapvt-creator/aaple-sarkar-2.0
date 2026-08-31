import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SERVICES_DATA, SERVICE_CATEGORIES } from '../../data/servicesData';
import { 
  Search, 
  Mic, 
  Sparkles, 
  ArrowRight, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  FileText, 
  Gift, 
  PenTool, 
  Building2, 
  GraduationCap, 
  Sprout, 
  Users, 
  Store,
  HelpCircle,
  TrendingUp,
  Award,
  ChevronRight,
  Filter,
  Check
} from 'lucide-react';
import { UserArchetype, ServiceCategory } from '../../types';

export const HomeView: React.FC = () => {
  const { 
    language, 
    t, 
    setActiveView, 
    navigateToService, 
    startApplication, 
    setIsVoiceSearchOpen,
    userArchetype,
    setUserArchetype,
    user
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | 'all'>('all');
  const [activeExplainId, setActiveExplainId] = useState<string | null>(null);

  // Dynamic icon mapper for categories
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileText': return <FileText className="w-6 h-6 text-[#E6AF2E]" />;
      case 'Gift': return <Gift className="w-6 h-6 text-emerald-400" />;
      case 'PenTool': return <PenTool className="w-6 h-6 text-sky-400" />;
      case 'Building2': return <Building2 className="w-6 h-6 text-indigo-400" />;
      case 'GraduationCap': return <GraduationCap className="w-6 h-6 text-purple-400" />;
      case 'Sprout': return <Sprout className="w-6 h-6 text-lime-400" />;
      case 'Users': return <Users className="w-6 h-6 text-rose-400" />;
      case 'Store': return <Store className="w-6 h-6 text-orange-400" />;
      default: return <FileText className="w-6 h-6 text-[#E6AF2E]" />;
    }
  };

  // Typo tolerance and smart search filter
  const filteredServices = SERVICES_DATA.filter(service => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) {
      if (selectedCategory !== 'all') {
        return service.category === selectedCategory;
      }
      if (userArchetype !== 'general' && service.featuredFor) {
        return service.featuredFor.includes(userArchetype);
      }
      return true;
    }

    const matchesName = service.name.toLowerCase().includes(q) || service.nameMr.includes(q);
    const matchesDesc = service.description.toLowerCase().includes(q) || service.descriptionMr.includes(q);
    const matchesTagline = service.tagline.toLowerCase().includes(q) || service.taglineMr.includes(q);
    const matchesDept = service.department.toLowerCase().includes(q) || service.departmentMr.includes(q);
    
    // Typo tolerances (e.g. "satbara" -> 7-12, "vima" -> crop insurance)
    const typoHit = 
      (q.includes('satbara') || q.includes('sat bara') || q.includes('7/12') || q.includes('७/१२')) && service.id === '7-12-extract' ||
      (q.includes('vima') || q.includes('bima') || q.includes('fasal') || q.includes('insurance')) && service.id === 'pm-fasal-bima' ||
      (q.includes('dakhla') || q.includes('income')) && service.id === 'income-certificate' ||
      (q.includes('caste') || q.includes('jaat') || q.includes('ncl')) && (service.id === 'caste-certificate' || service.id === 'non-creamy-layer') ||
      (q.includes('domicile') || q.includes('adivas') || q.includes('rahavasi')) && service.id === 'domicile-certificate';

    return matchesName || matchesDesc || matchesTagline || matchesDept || typoHit;
  });

  const popularServices = SERVICES_DATA.filter(s => s.popular);

  return (
    <div className="space-y-12 pb-16">
      {/* 1. HERO SECTION: "START WITH YOUR NEED" */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#030712] via-[#0F172A] to-[#030712] pt-12 sm:pt-20 pb-14 sm:pb-24 border-b border-white/10">
        {/* Subtle Ambient Lighting Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-[#E6AF2E]/10 via-[#F27D26]/10 to-transparent blur-3xl pointer-events-none rounded-full" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
          {/* Government Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6AF2E]/10 border border-[#E6AF2E]/30 text-[#E6AF2E] text-xs font-bold shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#E6AF2E] animate-ping" />
            <span>{language === 'mr' ? 'आपले सरकार २.० — जलद व सोपी लोकसेवा' : 'Aaple Sarkar 2.0 — Frictionless Citizen Services'}</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15]">
            {t.hero.headline}
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            {t.hero.subtitle}
          </p>

          {/* Central Search Box with Voice Search & Autocomplete */}
          <div className="max-w-3xl mx-auto pt-2">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 sm:pl-5 flex items-center pointer-events-none text-white/40 group-focus-within:text-[#E6AF2E] transition">
                <Search className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <input
                id="main-universal-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.hero.searchPlaceholder}
                className="w-full pl-12 sm:pl-14 pr-28 sm:pr-36 py-4 sm:py-5 text-sm sm:text-base bg-[#111827]/90 border-2 border-white/10 group-focus-within:border-[#E6AF2E] rounded-2xl sm:rounded-3xl shadow-2xl text-white placeholder:text-white/40 focus:outline-hidden transition"
              />
              <div className="absolute inset-y-0 right-2 sm:right-3 flex items-center gap-1 sm:gap-2">
                <button
                  id="hero-voice-search-btn"
                  onClick={() => setIsVoiceSearchOpen(true)}
                  className="px-3 sm:px-4 py-2 sm:py-2.5 bg-[#E6AF2E] hover:bg-[#E6AF2E]/90 text-black font-bold text-xs sm:text-sm rounded-xl sm:rounded-2xl flex items-center gap-1.5 transition shadow-md shadow-amber-500/20"
                  title="Speak in Marathi or English"
                >
                  <Mic className="w-4 h-4 text-black animate-pulse" />
                  <span className="hidden sm:inline">{language === 'mr' ? 'आवाज शोध' : 'Voice'}</span>
                </button>
              </div>
            </div>

            {/* Quick Autocomplete Suggestions Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs">
              <span className="text-white/50 font-semibold">{t.hero.popularSearches}</span>
              {[
                { label: language === 'mr' ? 'उत्पन्नाचा दाखला' : 'Income Certificate', query: 'income' },
                { label: language === 'mr' ? 'जात प्रमाणपत्र' : 'Caste Certificate', query: 'caste' },
                { label: language === 'mr' ? 'अधिवास दाखला' : 'Domicile', query: 'domicile' },
                { label: language === 'mr' ? '७/१२ उतारा' : '7/12 Extract', query: '7/12' },
                { label: language === 'mr' ? '१ रु. पीक विमा' : '1 Rupee Fasal Bima', query: 'bima' },
                { label: language === 'mr' ? 'गुमास्ता परवाना' : 'Gumasta License', query: 'gumasta' },
              ].map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setSearchQuery(item.query)}
                  className="px-3 py-1 rounded-full bg-white/5 hover:bg-[#E6AF2E]/20 text-white/80 hover:text-[#E6AF2E] font-medium border border-white/10 hover:border-[#E6AF2E]/40 shadow-xs transition"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Smart Service Finder Quick Banner */}
          <div className="pt-4 max-w-xl mx-auto">
            <button
              id="hero-smart-finder-cta"
              onClick={() => setActiveView('service_finder')}
              className="w-full p-3.5 rounded-2xl bg-gradient-to-r from-[#E6AF2E] via-[#F27D26] to-[#E6AF2E] hover:brightness-110 text-black font-bold text-xs sm:text-sm flex items-center justify-between shadow-lg shadow-orange-500/20 transition group"
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 fill-black text-black" />
                <span className="text-left">
                  {t.hero.helpMeFindCTA}
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. CITIZEN ARCHETYPE PERSONALIZATION BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-[#111827] p-4 rounded-2xl border border-white/10 shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#E6AF2E]" />
            <span className="text-xs font-bold text-white">
              {language === 'mr' ? 'नागरिक प्रकारानुसार फिल्टर करा:' : 'Personalize by Citizen Role:'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            {[
              { key: 'general', label: t.archetypeFilter.all },
              { key: 'student', label: t.archetypeFilter.student },
              { key: 'farmer', label: t.archetypeFilter.farmer },
              { key: 'senior', label: t.archetypeFilter.senior },
              { key: 'business', label: t.archetypeFilter.business }
            ].map((arch) => (
              <button
                key={arch.key}
                onClick={() => setUserArchetype(arch.key as UserArchetype)}
                className={`px-3 py-1.5 rounded-xl transition ${
                  userArchetype === arch.key
                    ? 'bg-[#E6AF2E] text-black font-bold shadow-md shadow-amber-500/20'
                    : 'bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/5'
                }`}
              >
                {arch.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. "I WANT TO..." SERVICE DISCOVERY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {t.categories.title}
            </h2>
            <p className="text-xs sm:text-sm text-white/50 mt-1">
              {t.categories.subtitle}
            </p>
          </div>

          <button
            onClick={() => setActiveView('services')}
            className="text-xs font-bold text-[#E6AF2E] hover:text-amber-300 flex items-center gap-1"
          >
            <span>{t.popularServices.viewAll}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setActiveView('services');
              }}
              className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#E6AF2E]/40 hover:bg-[#1E293B] text-left transition group flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-white/5 group-hover:bg-[#E6AF2E]/10 flex items-center justify-center transition border border-white/5">
                  {getCategoryIcon(cat.icon)}
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-white group-hover:text-[#E6AF2E] transition">
                    {language === 'mr' ? cat.nameMr : cat.name}
                  </h3>
                  <p className="text-[11px] text-white/50 mt-1 line-clamp-2">
                    {cat.desc}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-white/40 group-hover:text-[#E6AF2E] font-semibold">
                <span>{cat.count} {language === 'mr' ? 'सेवा' : 'Services'}</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. POPULAR CITIZEN SERVICES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#E6AF2E]" />
              <h2 className="text-2xl font-black text-white tracking-tight">
                {t.popularServices.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-white/50 mt-0.5">
              {t.popularServices.subtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredServices.slice(0, 6).map((service) => (
            <div
              key={service.id}
              className="bg-[#111827] rounded-2xl border border-white/10 p-5 shadow-lg hover:border-[#E6AF2E]/50 transition flex flex-col justify-between"
            >
              <div>
                {/* Top Badge & Fee */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/5 text-white/70 border border-white/10">
                    {language === 'mr' ? service.departmentMr : service.department}
                  </span>
                  <div className="text-right">
                    <span className="text-xs font-bold text-white block">
                      {service.fee === 0 ? (language === 'mr' ? 'मोफत' : 'Free') : `₹${service.fee}`}
                    </span>
                    <span className="text-[10px] text-white/50 flex items-center gap-0.5 justify-end">
                      <Clock className="w-3 h-3 text-white/40" />
                      {service.processingDays === 0 ? t.popularServices.instant : `${service.processingDays} ${t.popularServices.days}`}
                    </span>
                  </div>
                </div>

                {/* Title & Tagline */}
                <h3 className="font-bold text-base text-white mb-1 leading-snug">
                  {language === 'mr' ? service.nameMr : service.name}
                </h3>
                <p className="text-xs text-white/60 line-clamp-2 mb-3">
                  {language === 'mr' ? service.taglineMr : service.tagline}
                </p>

                {/* "Explain Simply" Popover toggle */}
                <div className="mb-4">
                  <button
                    onClick={() => setActiveExplainId(activeExplainId === service.id ? null : service.id)}
                    className="text-[11px] font-semibold text-[#E6AF2E] hover:text-amber-300 flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3 text-[#E6AF2E] fill-[#E6AF2E]" />
                    <span>{language === 'mr' ? 'सोप्या भाषेत स्पष्टीकरण' : 'Explain Simply'}</span>
                  </button>

                  {activeExplainId === service.id && (
                    <div className="mt-2 p-3 rounded-xl bg-[#E6AF2E]/10 border border-[#E6AF2E]/30 text-xs text-amber-200 animate-in fade-in duration-150 leading-relaxed">
                      {language === 'mr' ? service.simplifiedExplanationMr : service.simplifiedExplanation}
                    </div>
                  )}
                </div>

                {/* Required Documents Counter */}
                <div className="text-[11px] text-white/50 flex items-center gap-1.5 pb-4 border-b border-white/5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>
                    {service.requiredDocuments.length} {language === 'mr' ? 'कागदपत्रे लागतील' : 'Documents required'} (DigiLocker ready)
                  </span>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 flex items-center justify-between gap-2">
                <button
                  id={`btn-details-${service.id}`}
                  onClick={() => navigateToService(service.id)}
                  className="px-3 py-2 rounded-xl text-xs font-semibold text-white/80 hover:text-white hover:bg-white/10 border border-white/10 transition"
                >
                  {t.popularServices.viewDetails}
                </button>

                <button
                  id={`btn-apply-${service.id}`}
                  onClick={() => startApplication(service)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#E6AF2E] hover:bg-[#E6AF2E]/90 text-black shadow-md shadow-amber-500/20 flex items-center gap-1.5 transition"
                >
                  <span>{t.popularServices.applyNow}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. "CONTINUE WHERE YOU LEFT OFF" CITIZEN SHORTCUT BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-[#111827] via-[#1E293B] to-[#111827] text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E6AF2E] animate-pulse" />
              <span className="text-xs font-bold text-[#E6AF2E] uppercase tracking-wider">
                {t.dashboard.continueTitle}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              {language === 'mr' ? 'जात प्रमाणपत्र अर्ज (OBC प्रवर्ग)' : 'Caste Certificate Application (OBC Category)'}
            </h3>
            <p className="text-xs sm:text-sm text-white/60">
              {language === 'mr'
                ? 'प्रगती: ६५% पूर्ण • वैयक्तिक माहिती ✓ पत्ता ✓ कागदपत्रे ● पुनरावलोकन ○'
                : 'Progress: 65% Completed • Personal Details ✓ Address ✓ Documents ● Review ○'}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setActiveView('dashboard')}
              className="px-4 py-2.5 bg-white/5 hover:bg-white/10 text-white/80 text-xs font-semibold rounded-xl border border-white/10 transition"
            >
              {language === 'mr' ? 'डॅशबोर्ड पहा' : 'View Dashboard'}
            </button>
            <button
              onClick={() => {
                const casteServ = SERVICES_DATA.find(s => s.id === 'caste-certificate');
                if (casteServ) startApplication(casteServ);
              }}
              className="px-6 py-2.5 bg-[#E6AF2E] hover:bg-[#E6AF2E]/90 text-black text-xs font-bold rounded-xl shadow-md shadow-amber-500/20 flex items-center gap-2 transition"
            >
              <span>{t.dashboard.continueBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. TRUST, TRANSPARENCY & STATUTORY COMPLIANCE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="p-8 rounded-3xl bg-white/5 border border-white/10 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#E6AF2E]/10 border border-[#E6AF2E]/30 text-[#E6AF2E] flex items-center justify-center mx-auto">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">
            {language === 'mr' ? 'अधिकृत महाराष्ट्र शासन लोकसेवा पोर्टल' : 'Official Maharashtra Government Citizen Service Portal'}
          </h3>
          <p className="text-xs sm:text-sm text-white/60 max-w-2xl mx-auto leading-relaxed">
            {language === 'mr'
              ? 'आपले सरकार २.० पोर्टलवरील सर्व सेवा महाराष्ट्र लोकसेवा हक्क कायदा २०१५ अंतर्गत अधिसूचित आहेत. प्रत्येक अर्जासाठी विहित वेळेत सेवा देणे अनिवार्य आहे.'
              : 'All public services rendered via Aaple Sarkar 2.0 are statutorily governed by the Maharashtra Right to Public Services Act, 2015 with time-bound digital delivery guarantees.'}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-white/70">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              100% Faceless & Online
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              DigiLocker & Aadhaar 2.0 Linked
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Court & Bank Valid QR Certificates
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
