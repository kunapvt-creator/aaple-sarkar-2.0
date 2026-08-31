import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Accessibility, 
  Type, 
  Eye, 
  Volume2, 
  VolumeX, 
  ZapOff, 
  Keyboard, 
  Check, 
  RotateCcw,
  Sparkles
} from 'lucide-react';

export const AccessibilityModal: React.FC = () => {
  const { 
    isAccessibilityOpen, 
    setIsAccessibilityOpen, 
    accessibility, 
    updateAccessibility, 
    language, 
    t,
    isSpeaking,
    readTextAloud,
    stopReadingAloud
  } = useApp();

  if (!isAccessibilityOpen) return null;

  const fontScales = [
    { label: 'A− (Small 90%)', value: 0.9 },
    { label: 'A (Standard 100%)', value: 1.0 },
    { label: 'A+ (Large 115%)', value: 1.15 },
    { label: 'A++ (Extra Large 130%)', value: 1.3 },
  ];

  const handleReset = () => {
    updateAccessibility({
      fontScale: 1.0,
      highContrast: false,
      reducedMotion: false,
      dyslexiaFont: false,
      keyboardNavActive: false,
      soundFeedback: true,
    });
    stopReadingAloud();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#030712]/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-[#0b1329] rounded-2xl shadow-2xl border border-white/10 w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh] text-slate-100"
        role="dialog"
        aria-modal="true"
        aria-labelledby="accessibility-title"
      >
        {/* Header */}
        <div className="bg-[#070d1e] text-white p-5 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#E6AF2E]/20 border border-[#E6AF2E]/40 flex items-center justify-center text-[#E6AF2E]">
              <Accessibility className="w-5 h-5" />
            </div>
            <div>
              <h3 id="accessibility-title" className="font-bold text-base text-white">
                {t.accessibility.title}
              </h3>
              <p className="text-xs text-slate-400">
                {t.accessibility.subtitle}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsAccessibilityOpen(false)}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition"
            aria-label="Close accessibility menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 overflow-y-auto text-sm">
          {/* 1. Text Size Scaling */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="font-bold text-slate-200 flex items-center gap-2">
                <Type className="w-4 h-4 text-[#E6AF2E]" />
                <span>{t.accessibility.textSize}</span>
              </label>
              <span className="text-xs font-semibold px-2 py-0.5 bg-white/10 rounded text-[#E6AF2E]">
                {Math.round(accessibility.fontScale * 100)}%
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {fontScales.map(scale => (
                <button
                  key={scale.value}
                  onClick={() => updateAccessibility({ fontScale: scale.value })}
                  className={`px-3 py-2 text-xs font-semibold rounded-xl border transition ${
                    accessibility.fontScale === scale.value
                      ? 'bg-[#E6AF2E] text-slate-950 border-[#E6AF2E] shadow-sm font-bold'
                      : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
                  }`}
                >
                  {scale.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2. High Contrast Mode */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-3">
              <Eye className="w-5 h-5 text-[#E6AF2E]" />
              <div>
                <div className="font-semibold text-slate-200">{t.accessibility.highContrast}</div>
                <div className="text-xs text-slate-400">
                  {language === 'mr' ? 'अति-स्पष्ट दृश्यतेसाठी काळी आणि पांढरी स्क्रीन' : 'High contrast visual presentation for low vision'}
                </div>
              </div>
            </div>
            <button
              onClick={() => updateAccessibility({ highContrast: !accessibility.highContrast })}
              className={`w-12 h-6 rounded-full transition relative p-0.5 ${
                accessibility.highContrast ? 'bg-[#E6AF2E]' : 'bg-slate-700'
              }`}
            >
              <div className={`w-5 h-5 rounded-full bg-slate-950 transition transform ${
                accessibility.highContrast ? 'translate-x-6 bg-slate-950' : 'translate-x-0 bg-white'
              }`} />
            </button>
          </div>

          {/* 3. Screen Reader Speech Synthesis */}
          <div className="p-3.5 rounded-xl bg-[#E6AF2E]/10 border border-[#E6AF2E]/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Volume2 className="w-5 h-5 text-[#E6AF2E]" />
              <div>
                <div className="font-semibold text-slate-100">
                  {language === 'mr' ? 'आवाज वाचन (Text-to-Speech)' : 'Text-to-Speech Audio'}
                </div>
                <div className="text-xs text-slate-300">
                  {language === 'mr' ? 'मराठी व इंग्रजी आवाजात मजकूर ऐका' : 'Listen to page content in Marathi & Indian English'}
                </div>
              </div>
            </div>
            <button
              onClick={() => {
                if (isSpeaking) {
                  stopReadingAloud();
                } else {
                  const sample = language === 'mr'
                    ? 'आपले सरकार २.० मध्ये आपले स्वागत आहे. शासकीय सेवा आता अधिक सोप्या पद्धतीने.'
                    : 'Welcome to Aaple Sarkar 2.0. Government of Maharashtra Citizen Services made simple.';
                  readTextAloud(sample);
                }
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                isSpeaking ? 'bg-rose-500 text-white animate-pulse' : 'bg-[#E6AF2E] hover:bg-[#F27D26] text-slate-950'
              }`}
            >
              {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{isSpeaking ? t.accessibility.stopReadAloud : t.accessibility.readAloud}</span>
            </button>
          </div>

          {/* 4. Reduced Motion */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-3">
              <ZapOff className="w-5 h-5 text-[#E6AF2E]" />
              <div>
                <div className="font-semibold text-slate-200">{t.accessibility.reducedMotion}</div>
                <div className="text-xs text-slate-400">
                  {language === 'mr' ? 'अनावश्यक अॅनिमेशन बंद करा' : 'Eliminate animations for vestibular sensitivities'}
                </div>
              </div>
            </div>
            <button
              onClick={() => updateAccessibility({ reducedMotion: !accessibility.reducedMotion })}
              className={`w-12 h-6 rounded-full transition relative p-0.5 ${
                accessibility.reducedMotion ? 'bg-[#E6AF2E]' : 'bg-slate-700'
              }`}
            >
              <div className={`w-5 h-5 rounded-full bg-slate-950 transition transform ${
                accessibility.reducedMotion ? 'translate-x-6 bg-slate-950' : 'translate-x-0 bg-white'
              }`} />
            </button>
          </div>

          {/* 5. Keyboard Navigation Hint */}
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs space-y-1.5 text-slate-400">
            <div className="font-bold text-slate-200 flex items-center gap-1.5">
              <Keyboard className="w-4 h-4 text-[#E6AF2E]" />
              <span>{t.accessibility.keyboardShortcuts}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
              <div><kbd className="px-1.5 py-0.5 bg-white/10 rounded border border-white/15 text-slate-200 font-mono">Tab</kbd> Move focus</div>
              <div><kbd className="px-1.5 py-0.5 bg-white/10 rounded border border-white/15 text-slate-200 font-mono">Enter</kbd> Select action</div>
              <div><kbd className="px-1.5 py-0.5 bg-white/10 rounded border border-white/15 text-slate-200 font-mono">Alt + M</kbd> Voice Search</div>
              <div><kbd className="px-1.5 py-0.5 bg-white/10 rounded border border-white/15 text-slate-200 font-mono">Esc</kbd> Close modal</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#070d1e] border-t border-white/10 flex items-center justify-between">
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 font-semibold px-2 py-1 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{language === 'mr' ? 'डीफॉल्ट पूर्ववत करा' : 'Reset Defaults'}</span>
          </button>
          <button
            onClick={() => setIsAccessibilityOpen(false)}
            className="px-5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs shadow-sm transition border border-white/10"
          >
            {t.accessibility.close}
          </button>
        </div>
      </div>
    </div>
  );
};
