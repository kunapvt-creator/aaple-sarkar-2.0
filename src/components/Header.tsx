import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Search, 
  Mic, 
  Accessibility, 
  Volume2, 
  VolumeX, 
  FileText, 
  Compass, 
  ShieldCheck, 
  User, 
  Bell, 
  HelpCircle, 
  Smartphone, 
  Monitor,
  Sparkles,
  MapPin,
  CheckCircle2
} from 'lucide-react';

export const Header: React.FC = () => {
  const { 
    language, 
    setLanguage, 
    t, 
    activeView, 
    setActiveView, 
    setIsVoiceSearchOpen, 
    setIsAccessibilityOpen,
    setIsUxCaseStudyOpen,
    notifications,
    user,
    deviceMode,
    toggleDeviceMode,
    isSpeaking,
    stopReadingAloud,
    readTextAloud
  } = useApp();

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleReadCurrent = () => {
    if (isSpeaking) {
      stopReadingAloud();
    } else {
      const heading = language === 'mr' 
        ? 'आपले सरकार २.० - महाराष्ट्र शासन. शासकीय सेवा आता अधिक सोप्या पद्धतीने.' 
        : 'Aaple Sarkar 2.0 - Government of Maharashtra. Citizen-first digital public services.';
      readTextAloud(heading);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#030712]/90 backdrop-blur-md border-b border-white/10 shadow-xl transition-colors">
      {/* Official Government Top Bar */}
      <div className="bg-black/80 text-slate-300 text-xs px-4 py-1.5 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 font-medium text-slate-300">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-xs shadow-emerald-400/50"></span>
              {t.govMaharashtra} | <span className="text-[#E6AF2E] font-semibold">{t.motto}</span>
            </span>
            <span className="hidden md:inline-block text-white/20">•</span>
            <span className="hidden md:inline-block text-white/50 text-[11px]">
              RTS Guarantee: 99.4% SLA Compliance
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            {/* Read Aloud Button */}
            <button
              id="header-read-aloud"
              onClick={handleReadCurrent}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition ${
                isSpeaking ? 'bg-[#E6AF2E] text-black font-bold border-[#E6AF2E]' : 'bg-white/5 border-white/10 hover:bg-white/10 text-white/80'
              }`}
              title={isSpeaking ? t.accessibility.stopReadAloud : t.accessibility.readAloud}
            >
              {isSpeaking ? <VolumeX className="w-3.5 h-3.5 text-black animate-bounce" /> : <Volume2 className="w-3.5 h-3.5 text-[#E6AF2E]" />}
              <span className="hidden sm:inline">{isSpeaking ? 'Stop Audio' : 'Audio'}</span>
            </button>

            {/* Accessibility Quick Toggle */}
            <button
              id="header-accessibility-btn"
              onClick={() => setIsAccessibilityOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 transition"
              title={t.nav.accessibility}
            >
              <Accessibility className="w-3.5 h-3.5 text-sky-400" />
              <span className="hidden sm:inline">{t.nav.accessibility}</span>
            </button>

            {/* Language Switcher */}
            <div className="flex items-center bg-white/5 rounded-lg p-0.5 border border-white/10">
              <button
                id="header-lang-mr"
                onClick={() => setLanguage('mr')}
                className={`px-2.5 py-0.5 text-xs font-semibold rounded-md transition ${
                  language === 'mr' ? 'bg-[#E6AF2E] text-black font-bold shadow-xs' : 'text-white/60 hover:text-white'
                }`}
              >
                मराठी
              </button>
              <button
                id="header-lang-en"
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-0.5 text-xs font-semibold rounded-md transition ${
                  language === 'en' ? 'bg-[#E6AF2E] text-black font-bold shadow-xs' : 'text-white/60 hover:text-white'
                }`}
              >
                English
              </button>
            </div>

            {/* Viewport Simulation Switcher for Reviewers */}
            <button
              id="header-device-mode-toggle"
              onClick={toggleDeviceMode}
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 transition"
              title="Preview in Mobile View (390px) vs Full Desktop"
            >
              {deviceMode === 'desktop' ? (
                <>
                  <Smartphone className="w-3 h-3 text-emerald-400" />
                  <span className="text-[11px]">Mobile View</span>
                </>
              ) : (
                <>
                  <Monitor className="w-3 h-3 text-sky-400" />
                  <span className="text-[11px]">Desktop View</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo & Maharashtra Crest */}
        <div 
          onClick={() => setActiveView('home')}
          className="flex items-center gap-3.5 cursor-pointer group select-none"
          id="brand-logo-btn"
        >
          <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#E6AF2E] to-[#F27D26] p-0.5 shadow-lg shadow-amber-500/20 group-hover:shadow-amber-500/40 transition">
            <div className="w-full h-full bg-[#030712] rounded-[14px] flex items-center justify-center text-white">
              {/* Maharashtra Rajmudra motif */}
              <div className="text-center font-serif leading-tight">
                <span className="text-[11px] font-black tracking-tighter text-[#E6AF2E] block">महा</span>
                <span className="text-[9px] font-bold text-orange-300 block -mt-1">शासन</span>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold tracking-tight text-white font-sans">
                {t.portalName}
              </span>
              <span className="px-2 py-0.5 text-[10px] font-bold bg-[#E6AF2E]/15 text-[#E6AF2E] rounded-md border border-[#E6AF2E]/30">
                2.0 NEXT-GEN
              </span>
            </div>
            <p className="text-[11px] text-white/50 font-medium">
              {language === 'mr' ? 'महाराष्ट्र शासन • लोकसेवा हक्क पोर्टल' : 'Government of Maharashtra • Citizen Portal'}
            </p>
          </div>
        </div>

        {/* Primary Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1.5 text-sm font-medium">
          <button
            id="nav-home-btn"
            onClick={() => setActiveView('home')}
            className={`px-3.5 py-2 rounded-xl transition ${
              activeView === 'home' 
                ? 'bg-[#E6AF2E]/15 text-[#E6AF2E] font-bold border border-[#E6AF2E]/30 shadow-xs' 
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            {t.nav.home}
          </button>

          <button
            id="nav-services-btn"
            onClick={() => setActiveView('services')}
            className={`px-3.5 py-2 rounded-xl transition ${
              activeView === 'services' || activeView === 'service_details'
                ? 'bg-[#E6AF2E]/15 text-[#E6AF2E] font-bold border border-[#E6AF2E]/30 shadow-xs' 
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            {t.nav.services}
          </button>

          <button
            id="nav-finder-btn"
            onClick={() => setActiveView('service_finder')}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition ${
              activeView === 'service_finder'
                ? 'bg-[#E6AF2E]/15 text-[#E6AF2E] font-bold border border-[#E6AF2E]/30 shadow-xs' 
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <Compass className="w-4 h-4 text-[#E6AF2E]" />
            <span>{t.nav.finder}</span>
          </button>

          <button
            id="nav-track-btn"
            onClick={() => setActiveView('track_application')}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition ${
              activeView === 'track_application'
                ? 'bg-[#E6AF2E]/15 text-[#E6AF2E] font-bold border border-[#E6AF2E]/30 shadow-xs' 
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>{t.nav.track}</span>
          </button>

          <button
            id="nav-kendras-btn"
            onClick={() => setActiveView('sewa_kendra')}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition ${
              activeView === 'sewa_kendra'
                ? 'bg-[#E6AF2E]/15 text-[#E6AF2E] font-bold border border-[#E6AF2E]/30 shadow-xs' 
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <MapPin className="w-4 h-4 text-rose-400" />
            <span>{t.nav.kendras}</span>
          </button>

          <button
            id="nav-help-btn"
            onClick={() => setActiveView('help_center')}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition ${
              activeView === 'help_center'
                ? 'bg-[#E6AF2E]/15 text-[#E6AF2E] font-bold border border-[#E6AF2E]/30 shadow-xs' 
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <HelpCircle className="w-4 h-4 text-white/50" />
            <span>{t.nav.help}</span>
          </button>
        </nav>

        {/* Right Quick Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Voice Search Button */}
          <button
            id="header-voice-search-trigger"
            onClick={() => setIsVoiceSearchOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-medium text-xs sm:text-sm border border-white/10 transition"
            title={t.hero.voiceSearch}
          >
            <Mic className="w-4 h-4 text-[#E6AF2E] animate-pulse" />
            <span className="hidden sm:inline">{t.hero.voiceSearch}</span>
          </button>

          {/* UX Competition Case Study Launcher */}
          <button
            id="header-ux-case-study-btn"
            onClick={() => setIsUxCaseStudyOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#E6AF2E] to-[#F27D26] hover:brightness-110 text-black font-bold text-xs sm:text-sm shadow-md shadow-orange-500/20 transition"
            title="View Competition UX Case Study & Design System Specs"
          >
            <Sparkles className="w-4 h-4 text-black fill-black" />
            <span className="hidden md:inline">UX Spec & Case Study</span>
            <span className="md:hidden">UX</span>
          </button>

          {/* Notifications Trigger */}
          <button
            id="header-notifications-btn"
            onClick={() => setActiveView('notifications')}
            className="relative p-2 rounded-xl hover:bg-white/10 text-white/70 hover:text-white transition border border-transparent hover:border-white/10"
            title="Notifications"
          >
            <Bell className="w-5 h-5 text-white/70" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Citizen Dashboard Profile Avatar */}
          <button
            id="header-profile-dashboard-btn"
            onClick={() => setActiveView('dashboard')}
            className={`flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl border transition ${
              activeView === 'dashboard' || activeView === 'my_applications' || activeView === 'my_certificates' || activeView === 'my_documents'
                ? 'bg-[#1E293B] text-white border-[#E6AF2E]/50 shadow-md shadow-amber-500/10' 
                : 'bg-white/5 hover:bg-white/10 text-white/90 border-white/10'
            }`}
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#E6AF2E] to-[#F27D26] text-black font-black text-xs flex items-center justify-center shadow-xs">
              RP
            </div>
            <div className="text-left hidden sm:block">
              <span className="text-xs font-bold block leading-tight text-white">
                {language === 'mr' ? 'राजेश पाटील' : 'Rajesh Patil'}
              </span>
              <span className={`text-[10px] flex items-center gap-1 ${
                activeView === 'dashboard' ? 'text-[#E6AF2E]' : 'text-white/50'
              }`}>
                <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400" />
                DigiLocker
              </span>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};
