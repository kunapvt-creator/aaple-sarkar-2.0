import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Mic, 
  MicOff, 
  Sparkles, 
  ArrowRight, 
  Volume2, 
  FileText, 
  CheckCircle2,
  Clock,
  IndianRupee
} from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';

export const VoiceSearchModal: React.FC = () => {
  const { 
    isVoiceSearchOpen, 
    setIsVoiceSearchOpen, 
    language, 
    navigateToService, 
    startApplication 
  } = useApp();

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [matchedServiceId, setMatchedServiceId] = useState<string | null>(null);

  const sampleVoicePrompts = [
    {
      text: 'मला उत्पन्नाचा दाखला काढायचा आहे',
      textEn: 'I need an Income Certificate for college scholarship',
      serviceId: 'income-certificate',
      labelMr: 'उत्पन्नाचा दाखला',
      labelEn: 'Income Certificate'
    },
    {
      text: 'जात प्रमाणपत्र आणि शाळा सोडल्याचा दाखला',
      textEn: 'Apply for Caste Certificate for OBC reservation',
      serviceId: 'caste-certificate',
      labelMr: 'जात प्रमाणपत्र',
      labelEn: 'Caste Certificate'
    },
    {
      text: 'डिजिटल ७/१२ उतारा आणि फेरफार नोंद',
      textEn: 'Download digitally signed 7/12 land record',
      serviceId: '7-12-extract',
      labelMr: '७/१२ उतारा',
      labelEn: '7/12 Land Record'
    },
    {
      text: '१ रुपयात शेतकरी पीक विमा योजना',
      textEn: 'Apply for 1 Rupee Crop Insurance (Fasal Bima)',
      serviceId: 'pm-fasal-bima',
      labelMr: '१ रुपयात पीक विमा',
      labelEn: '1 Rupee Crop Insurance'
    },
    {
      text: 'दुकान सुरू करण्यासाठी गुमास्ता परवाना',
      textEn: 'Gumasta Shop and Establishment License',
      serviceId: 'gumasta-license',
      labelMr: 'गुमास्ता परवाना',
      labelEn: 'Gumasta License'
    }
  ];

  useEffect(() => {
    if (isVoiceSearchOpen) {
      setIsListening(true);
      setTranscript('');
      setMatchedServiceId(null);

      // Attempt Web Speech API if supported in browser
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        try {
          const recognition = new SpeechRecognition();
          recognition.lang = language === 'mr' ? 'mr-IN' : 'en-IN';
          recognition.continuous = false;
          recognition.interimResults = true;

          recognition.onresult = (event: any) => {
            const current = event.results[0][0].transcript;
            setTranscript(current);
            matchVoiceQuery(current);
          };

          recognition.onerror = () => {
            setIsListening(false);
          };

          recognition.onend = () => {
            setIsListening(false);
          };

          recognition.start();

          return () => {
            try { recognition.stop(); } catch (e) {}
          };
        } catch (err) {
          console.log('Speech recognition fallback active');
        }
      }
    }
  }, [isVoiceSearchOpen, language]);

  const matchVoiceQuery = (query: string) => {
    const q = query.toLowerCase();
    if (q.includes('उत्पन्न') || q.includes('income') || q.includes('dakhla') || q.includes('scholarship')) {
      setMatchedServiceId('income-certificate');
    } else if (q.includes('जात') || q.includes('caste') || q.includes('obc') || q.includes('sc') || q.includes('st')) {
      setMatchedServiceId('caste-certificate');
    } else if (q.includes('7/12') || q.includes('७/१२') || q.includes('सातबारा') || q.includes('satbara') || q.includes('land')) {
      setMatchedServiceId('7-12-extract');
    } else if (q.includes('विमा') || q.includes('bima') || q.includes('crop') || q.includes('fasal') || q.includes('शेतकरी')) {
      setMatchedServiceId('pm-fasal-bima');
    } else if (q.includes('गुमास्ता') || q.includes('gumasta') || q.includes('shop') || q.includes('दुकान') || q.includes('business')) {
      setMatchedServiceId('gumasta-license');
    } else if (q.includes('अधिवास') || q.includes('domicile') || q.includes('nationality')) {
      setMatchedServiceId('domicile-certificate');
    } else {
      setMatchedServiceId('income-certificate');
    }
  };

  const handleSimulateVoice = (promptObj: typeof sampleVoicePrompts[0]) => {
    setIsListening(false);
    const spoken = language === 'mr' ? promptObj.text : promptObj.textEn;
    setTranscript(spoken);
    setMatchedServiceId(promptObj.serviceId);
  };

  if (!isVoiceSearchOpen) return null;

  const matchedService = SERVICES_DATA.find(s => s.id === matchedServiceId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#030712]/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-[#0b1329] rounded-3xl shadow-2xl border border-white/10 w-full max-w-xl overflow-hidden flex flex-col max-h-[92vh] text-slate-100"
        role="dialog"
        aria-modal="true"
        aria-labelledby="voice-search-title"
      >
        {/* Header */}
        <div className="p-6 bg-gradient-to-br from-[#070d1e] via-[#0b1329] to-[#251908] text-white flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E6AF2E]/20 border border-[#E6AF2E]/40 flex items-center justify-center text-[#E6AF2E]">
              <Mic className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 id="voice-search-title" className="font-bold text-lg text-white">
                {language === 'mr' ? 'आवाज सेवा शोध (Voice Assistant)' : 'Voice Service Assistant'}
              </h3>
              <p className="text-xs text-[#E6AF2E]/80">
                {language === 'mr' ? 'मराठी किंवा इंग्रजीत बोला' : 'Speak naturally in Marathi or English'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsVoiceSearchOpen(false)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Listening Animation Area */}
        <div className="p-6 text-center border-b border-white/10 bg-[#070d1e]/60">
          <div className="relative inline-flex items-center justify-center mb-4">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${
              isListening ? 'bg-[#E6AF2E] text-slate-950 shadow-lg shadow-[#E6AF2E]/30 scale-110' : 'bg-white/10 text-slate-300'
            }`}>
              <Mic className={`w-9 h-9 ${isListening ? 'animate-bounce' : ''}`} />
            </div>
            {isListening && (
              <>
                <span className="absolute -inset-2 rounded-full border-2 border-[#E6AF2E]/60 animate-ping" />
                <span className="absolute -inset-4 rounded-full border border-[#E6AF2E]/30 animate-pulse" />
              </>
            )}
          </div>

          <div className="text-sm font-semibold text-slate-200 min-h-[28px] flex items-center justify-center">
            {transcript ? (
              <span className="text-[#E6AF2E] bg-[#E6AF2E]/15 px-4 py-1.5 rounded-full border border-[#E6AF2E]/40 font-medium">
                « "{transcript}" »
              </span>
            ) : isListening ? (
              <span className="text-slate-400 animate-pulse">
                {language === 'mr' ? 'ऐकत आहे... कृपया तुमची गरज सांगा...' : 'Listening... Tell us what government service you need...'}
              </span>
            ) : (
              <span className="text-slate-400">
                {language === 'mr' ? 'मायक्रोफोनवर क्लिक करा किंवा खालील पर्यायांवर टॅप करा' : 'Click the microphone or tap a sample below'}
              </span>
            )}
          </div>
        </div>

        {/* Matched Result Card if found */}
        {matchedService && (
          <div className="p-5 bg-[#E6AF2E]/10 border-b border-[#E6AF2E]/20 animate-in slide-in-from-bottom-3 duration-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-[#E6AF2E] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#E6AF2E] fill-[#E6AF2E]" />
                {language === 'mr' ? 'ओळखलेली शासकीय सेवा:' : 'Identified Government Service:'}
              </span>
              <span className="text-xs font-semibold px-2 py-0.5 bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                {language === 'mr' ? 'थेट उपलब्ध' : 'Verified'}
              </span>
            </div>

            <div className="bg-[#0f1a38] p-4 rounded-2xl border border-white/10 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-bold text-base text-white">
                    {language === 'mr' ? matchedService.nameMr : matchedService.name}
                  </h4>
                  <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                    {language === 'mr' ? matchedService.simplifiedExplanationMr : matchedService.simplifiedExplanation}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-[#E6AF2E] block">₹{matchedService.fee}</span>
                  <span className="text-[10px] text-slate-400 flex items-center gap-0.5 justify-end mt-0.5">
                    <Clock className="w-3 h-3 text-slate-400" /> {matchedService.processingDays} {language === 'mr' ? 'दिवस' : 'days'}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                <button
                  onClick={() => {
                    setIsVoiceSearchOpen(false);
                    navigateToService(matchedService.id);
                  }}
                  className="px-4 py-2 text-xs font-semibold text-slate-300 bg-white/5 hover:bg-white/10 rounded-xl transition border border-white/10"
                >
                  {language === 'mr' ? 'तपशील व कागदपत्रे पहा' : 'View Requirements'}
                </button>
                <button
                  onClick={() => {
                    setIsVoiceSearchOpen(false);
                    startApplication(matchedService);
                  }}
                  className="px-5 py-2 text-xs font-bold text-slate-950 bg-[#E6AF2E] hover:bg-[#F27D26] rounded-xl shadow-sm flex items-center gap-1.5 transition"
                >
                  <span>{language === 'mr' ? 'आत्ताच अर्ज करा' : 'Apply Now'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Quick Sample Voice Prompts */}
        <div className="p-6 overflow-y-auto space-y-3">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            {language === 'mr' ? 'किंवा चाचणीसाठी उदाहरण निवडा (Click to test):' : 'Or tap a real-life citizen voice query:'}
          </label>
          <div className="grid grid-cols-1 gap-2">
            {sampleVoicePrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSimulateVoice(prompt)}
                className="flex items-center justify-between p-3 rounded-xl border border-white/10 hover:border-[#E6AF2E]/40 hover:bg-[#E6AF2E]/10 bg-white/5 text-left transition group text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-white/10 group-hover:bg-[#E6AF2E]/20 flex items-center justify-center text-slate-300 group-hover:text-[#E6AF2E] shrink-0">
                    <Volume2 className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="font-semibold text-slate-200 group-hover:text-white block">
                      "{language === 'mr' ? prompt.text : prompt.textEn}"
                    </span>
                    <span className="text-[10px] text-slate-400 group-hover:text-[#E6AF2E]">
                      → {language === 'mr' ? prompt.labelMr : prompt.labelEn}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-[#E6AF2E] transition transform group-hover:translate-x-1" />
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#070d1e] border-t border-white/10 flex items-center justify-between">
          <span className="text-[11px] text-slate-400">
            Powered by Voice Accessibility Engine • WCAG 2.1
          </span>
          <button
            onClick={() => setIsVoiceSearchOpen(false)}
            className="px-4 py-2 text-xs font-bold text-slate-300 hover:bg-white/10 rounded-xl transition border border-white/10"
          >
            {language === 'mr' ? 'बंद करा' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
