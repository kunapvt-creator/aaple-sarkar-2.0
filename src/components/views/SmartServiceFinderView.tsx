import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SERVICES_DATA } from '../../data/servicesData';
import { 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  FileText, 
  ShieldCheck, 
  RotateCcw,
  IndianRupee
} from 'lucide-react';
import { ServiceItem } from '../../types';

export const SmartServiceFinderView: React.FC = () => {
  const { language, t, setActiveView, navigateToService, startApplication } = useApp();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedNeed, setSelectedNeed] = useState<string>('certificate');
  const [selectedWho, setSelectedWho] = useState<string>('student');
  const [selectedWhy, setSelectedWhy] = useState<string>('education');

  const needsList = [
    { id: 'certificate', title: 'Official Certificate / Proof', titleMr: 'शासकीय दाखला / प्रमाणपत्र', icon: '📄', desc: 'Income, Caste, Domicile, Birth records' },
    { id: 'scheme', title: 'Government Welfare Scheme / Subsidy', titleMr: 'शासकीय योजना / अनुदान', icon: '💰', desc: 'Direct bank transfer, crop insurance, solar pumps' },
    { id: 'registration', title: 'Legal Registration / License', titleMr: 'नोंदणी / परवाना', icon: '📝', desc: 'Shop Gumasta, employment registration' },
    { id: 'permission', title: 'NOC / Permission', titleMr: 'परवानगी / ना-हरकत प्रमाणपत्र', icon: '🏢', desc: 'Water connection, tree cutting, building permits' },
  ];

  const whoList = [
    { id: 'myself', title: 'Myself (Individual)', titleMr: 'माझ्यासाठी (स्वतः)', icon: '👤' },
    { id: 'student', title: 'College / School Student', titleMr: 'महाविद्यालयीन / शालेय विद्यार्थी', icon: '🎓' },
    { id: 'farmer', title: 'Farmer / Cultivator', titleMr: 'शेतकरी / खातेदार', icon: '🌾' },
    { id: 'senior', title: 'Senior Citizen (60+)', titleMr: 'ज्येष्ठ नागरिक (६०+)', icon: '👨‍🦳' },
    { id: 'business', title: 'Small Business / Shopkeeper', titleMr: 'दुकानदार / व्यावसायिक', icon: '🏪' },
  ];

  const whyList = [
    { id: 'education', title: 'College Admission / Scholarship / Fee Concession', titleMr: 'कॉलेज प्रवेश / महाडीबीटी शिष्यवृत्ती / फी सवलत', icon: '🏫' },
    { id: 'employment', title: 'Government Job Recruitment (MPSC / Saral Seva)', titleMr: 'शासकीय नोकरी / भरती परीक्षा', icon: '💼' },
    { id: 'property', title: 'Land Record, Bank Loan or Farming Subsidy', titleMr: 'जमीन, शेती कर्ज किंवा पीक विमा', icon: '🚜' },
    { id: 'financial', title: 'Health Scheme (MJPJAY) or Pension', titleMr: 'आरोग्य योजना किंवा पेन्शन लाभ', icon: '🏥' },
    { id: 'trade', title: 'New Business / Current Account Setup', titleMr: 'नवीन व्यवसाय / चालू बँक खाते', icon: '💳' },
  ];

  // Dynamic recommendation logic
  const getRecommendedService = (): ServiceItem => {
    if (selectedWho === 'farmer' || selectedWhy === 'property') {
      if (selectedNeed === 'scheme') return SERVICES_DATA.find(s => s.id === 'pm-fasal-bima') || SERVICES_DATA[0];
      return SERVICES_DATA.find(s => s.id === '7-12-extract') || SERVICES_DATA[0];
    }
    if (selectedWho === 'business' || selectedWhy === 'trade') {
      return SERVICES_DATA.find(s => s.id === 'gumasta-license') || SERVICES_DATA[0];
    }
    if (selectedWho === 'senior') {
      return SERVICES_DATA.find(s => s.id === 'senior-citizen-card') || SERVICES_DATA[0];
    }
    if (selectedWho === 'student' || selectedWhy === 'education') {
      if (selectedNeed === 'scheme') return SERVICES_DATA.find(s => s.id === 'mahadbt-scholarship') || SERVICES_DATA[0];
      return SERVICES_DATA.find(s => s.id === 'income-certificate') || SERVICES_DATA[0];
    }
    return SERVICES_DATA.find(s => s.id === 'income-certificate') || SERVICES_DATA[0];
  };

  const recommendedService = getRecommendedService();

  const handleReset = () => {
    setCurrentStep(1);
    setSelectedNeed('certificate');
    setSelectedWho('student');
    setSelectedWhy('education');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Top Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6AF2E]/10 border border-[#E6AF2E]/30 text-[#E6AF2E] text-xs font-bold shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#E6AF2E] fill-[#E6AF2E]" />
          <span>{t.guidedFinder.badge}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          {t.guidedFinder.title}
        </h1>
        <p className="text-sm text-white/60 max-w-xl mx-auto">
          {t.guidedFinder.subtitle}
        </p>
      </div>

      {/* 3 Step Wizard Progress Bar */}
      <div className="bg-[#111827] p-4 sm:p-8 rounded-3xl border border-white/10 shadow-2xl">
        <div className="flex items-center justify-between max-w-lg mx-auto mb-8">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition ${
                currentStep === step 
                  ? 'bg-[#E6AF2E] text-black shadow-lg ring-4 ring-[#E6AF2E]/20' 
                  : currentStep > step 
                  ? 'bg-emerald-500 text-black font-black' 
                  : 'bg-white/5 text-white/40 border border-white/10'
              }`}>
                {currentStep > step ? <CheckCircle2 className="w-4 h-4" /> : step === 4 ? '✓' : step}
              </div>
              {step < 4 && <div className={`w-10 sm:w-16 h-1 rounded ${currentStep > step ? 'bg-emerald-500' : 'bg-white/10'}`} />}
            </div>
          ))}
        </div>

        {/* STEP 1: What do you need? */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="text-center space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E6AF2E]">Question 1 of 3</span>
              <h2 className="text-xl font-bold text-white">{t.guidedFinder.step1}</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {needsList.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedNeed(item.id)}
                  className={`p-4 rounded-2xl border text-left transition flex items-start gap-3.5 ${
                    selectedNeed === item.id 
                      ? 'border-[#E6AF2E] bg-[#E6AF2E]/10 shadow-md ring-2 ring-[#E6AF2E]/40 text-white' 
                      : 'border-white/10 bg-white/5 hover:bg-white/10 text-white/80'
                  }`}
                >
                  <span className="text-2xl shrink-0">{item.icon}</span>
                  <div>
                    <h3 className="font-bold text-sm text-white">
                      {language === 'mr' ? item.titleMr : item.title}
                    </h3>
                    <p className="text-xs text-white/50 mt-0.5">{item.desc}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="pt-4 flex justify-end">
              <button
                onClick={() => setCurrentStep(2)}
                className="px-6 py-3 rounded-2xl bg-[#E6AF2E] hover:bg-[#E6AF2E]/90 text-black font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-amber-500/20 transition"
              >
                <span>{language === 'mr' ? 'पुढील प्रश्न →' : 'Next Question →'}</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Who is this for? */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="text-center space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E6AF2E]">Question 2 of 3</span>
              <h2 className="text-xl font-bold text-white">{t.guidedFinder.step2}</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {whoList.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedWho(item.id)}
                  className={`p-4 rounded-2xl border text-left transition flex items-center gap-3.5 ${
                    selectedWho === item.id 
                      ? 'border-[#E6AF2E] bg-[#E6AF2E]/10 shadow-md ring-2 ring-[#E6AF2E]/40 text-white' 
                      : 'border-white/10 bg-white/5 hover:bg-white/10 text-white/80'
                  }`}
                >
                  <span className="text-2xl shrink-0">{item.icon}</span>
                  <div>
                    <h3 className="font-bold text-sm text-white">
                      {language === 'mr' ? item.titleMr : item.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>

            <div className="pt-4 flex items-center justify-between">
              <button
                onClick={() => setCurrentStep(1)}
                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 font-semibold text-xs border border-white/10 transition"
              >
                ← {language === 'mr' ? 'मागे' : 'Back'}
              </button>
              <button
                onClick={() => setCurrentStep(3)}
                className="px-6 py-3 rounded-2xl bg-[#E6AF2E] hover:bg-[#E6AF2E]/90 text-black font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-amber-500/20 transition"
              >
                <span>{language === 'mr' ? 'पुढील प्रश्न →' : 'Next Question →'}</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Why do you need it? */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="text-center space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E6AF2E]">Question 3 of 3</span>
              <h2 className="text-xl font-bold text-white">{t.guidedFinder.step3}</h2>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {whyList.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedWhy(item.id)}
                  className={`p-4 rounded-2xl border text-left transition flex items-center gap-3.5 ${
                    selectedWhy === item.id 
                      ? 'border-[#E6AF2E] bg-[#E6AF2E]/10 shadow-md ring-2 ring-[#E6AF2E]/40 text-white' 
                      : 'border-white/10 bg-white/5 hover:bg-white/10 text-white/80'
                  }`}
                >
                  <span className="text-2xl shrink-0">{item.icon}</span>
                  <div>
                    <h3 className="font-bold text-sm text-white">
                      {language === 'mr' ? item.titleMr : item.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>

            <div className="pt-4 flex items-center justify-between">
              <button
                onClick={() => setCurrentStep(2)}
                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 font-semibold text-xs border border-white/10 transition"
              >
                ← {language === 'mr' ? 'मागे' : 'Back'}
              </button>
              <button
                onClick={() => setCurrentStep(4)}
                className="px-6 py-3 rounded-2xl bg-[#E6AF2E] hover:bg-[#E6AF2E]/90 text-black font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-amber-500/20 transition"
              >
                <Sparkles className="w-4 h-4 fill-black text-black" />
                <span>{language === 'mr' ? 'योग्य सेवा पहा' : 'Find My Service'}</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: RECOMMENDATION SCREEN */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-in zoom-in-95 duration-200">
            <div className="text-center space-y-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-bold mb-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                {t.guidedFinder.matchedTag}
              </span>
              <h2 className="text-2xl font-black text-white">
                {t.guidedFinder.recommendation}
              </h2>
            </div>

            {/* Recommended Service Card */}
            <div className="p-6 rounded-3xl bg-[#1E293B] border-2 border-[#E6AF2E]/60 shadow-xl space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-white/10">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#E6AF2E] block">
                    {language === 'mr' ? recommendedService.departmentMr : recommendedService.department}
                  </span>
                  <h3 className="text-xl font-black text-white mt-0.5">
                    {language === 'mr' ? recommendedService.nameMr : recommendedService.name}
                  </h3>
                  <p className="text-xs text-white/70 mt-1 max-w-xl">
                    {language === 'mr' ? recommendedService.simplifiedExplanationMr : recommendedService.simplifiedExplanation}
                  </p>
                </div>

                <div className="bg-[#030712] px-4 py-2 rounded-2xl border border-white/10 text-right shrink-0">
                  <span className="text-xs font-bold text-white block">
                    {recommendedService.fee === 0 ? 'Free' : `₹${recommendedService.fee}`}
                  </span>
                  <span className="text-[10px] text-white/50 flex items-center gap-1 justify-end">
                    <Clock className="w-3 h-3 text-white/40" />
                    {recommendedService.processingDays} {language === 'mr' ? 'दिवस' : 'days'}
                  </span>
                </div>
              </div>

              {/* Required Documents Pill checklist */}
              <div>
                <h4 className="text-xs font-bold text-white mb-2">
                  {language === 'mr' ? 'लागणारी कागदपत्रे (DigiLocker उपलब्ध):' : 'Required Documents (DigiLocker Verified):'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {recommendedService.requiredDocuments.map((doc) => (
                    <div key={doc.id} className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="text-white font-medium">{language === 'mr' ? doc.nameMr : doc.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 text-xs font-semibold border border-white/10 flex items-center justify-center gap-1.5 transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{language === 'mr' ? 'पुन्हा शोधा (Restart)' : 'Change Answers'}</span>
                </button>

                <div className="w-full sm:w-auto flex items-center gap-2">
                  <button
                    onClick={() => navigateToService(recommendedService.id)}
                    className="w-1/2 sm:w-auto px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold border border-white/10 transition"
                  >
                    {t.popularServices.viewDetails}
                  </button>
                  <button
                    onClick={() => startApplication(recommendedService)}
                    className="w-1/2 sm:w-auto px-6 py-2.5 rounded-xl bg-[#E6AF2E] hover:bg-[#E6AF2E]/90 text-black text-xs font-bold shadow-md shadow-amber-500/20 flex items-center justify-center gap-2 transition"
                  >
                    <span>{t.popularServices.applyNow}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
