import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ArrowLeft, 
  ArrowRight, 
  Clock, 
  IndianRupee, 
  Building, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles, 
  FileText, 
  AlertCircle,
  HelpCircle,
  Share2,
  Check,
  Zap
} from 'lucide-react';
import { SERVICES_DATA } from '../../data/servicesData';

export const ServiceDetailView: React.FC = () => {
  const { 
    selectedServiceId, 
    setActiveView, 
    startApplication, 
    language, 
    t,
    userDocuments
  } = useApp();

  const service = SERVICES_DATA.find(s => s.id === selectedServiceId) || SERVICES_DATA[0];

  const eligibilityList = service.eligibilityCriteria || service.eligibility || [
    'Resident of Maharashtra state',
    'Valid Aadhaar card linked with mobile',
    'Applicable family documentation'
  ];

  const eligibilityListMr = service.eligibilityCriteriaMr || service.eligibilityMr || [
    'महाराष्ट्र राज्याचा अधिवासी असणे आवश्यक',
    'आधार कार्ड व मोबाईल क्रमांक लिंक असणे आवश्यक',
    'संबंधित कौटुंबिक कागदपत्रे उपलब्ध असणे'
  ];

  // Interactive Readiness Checklist state
  const [checkedCriteria, setCheckedCriteria] = useState<{ [key: number]: boolean }>({
    0: true,
    1: true,
    2: true,
  });

  const toggleCriteria = (index: number) => {
    setCheckedCriteria(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const totalCriteria = eligibilityList.length;
  const fulfilledCount = Object.values(checkedCriteria).filter(Boolean).length;
  const isFullyEligible = fulfilledCount >= totalCriteria;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Back Button & Breadcrumbs */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setActiveView('services')}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-slate-100 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'mr' ? '← सर्व सेवा यादीकडे परत' : '← Back to All Services'}</span>
        </button>

        <span className="text-[11px] text-slate-500 font-mono">
          RTS Service Code: #{service.id.toUpperCase()}
        </span>
      </div>

      {/* Top Banner Card */}
      <div className="bg-[#111827] rounded-3xl border border-white/10 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-white/10">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#E6AF2E]/15 text-[#E6AF2E] border border-[#E6AF2E]/30">
                {language === 'mr' ? service.departmentMr : service.department}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300">
                {service.subDepartment || (language === 'mr' ? 'नागरिक सेवा कक्ष' : 'Citizen Service Cell')}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-100 tracking-tight">
              {language === 'mr' ? service.nameMr : service.name}
            </h1>
            <p className="text-sm text-slate-400 leading-relaxed">
              {language === 'mr' ? service.descriptionMr : service.description}
            </p>
          </div>

          {/* SLA & Fee Card */}
          <div className="bg-[#0b0f19] p-4 rounded-2xl border border-white/10 text-right space-y-2 shrink-0">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">{t.serviceDetail.fee}</span>
              <span className="text-2xl font-black text-slate-100">
                {service.fee === 0 ? (language === 'mr' ? 'मोफत' : 'Free') : `₹${service.fee}`}
              </span>
            </div>
            <div className="pt-2 border-t border-white/10">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">{t.serviceDetail.time}</span>
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 justify-end">
                <Clock className="w-3.5 h-3.5" />
                {service.processingDays} {language === 'mr' ? 'कामाचे दिवस' : 'Working Days'}
              </span>
            </div>
          </div>
        </div>

        {/* "Explain Simply" Plain-Language Box */}
        <div className="p-4 rounded-2xl bg-[#E6AF2E]/10 border border-[#E6AF2E]/30 text-xs sm:text-sm space-y-1">
          <div className="font-bold flex items-center gap-1.5 text-[#E6AF2E]">
            <Sparkles className="w-4 h-4 text-[#E6AF2E] fill-[#E6AF2E]" />
            <span>{t.serviceDetail.simplified}</span>
          </div>
          <p className="text-slate-300 leading-relaxed">
            {language === 'mr' ? service.simplifiedExplanationMr : service.simplifiedExplanation}
          </p>
        </div>

        {/* Interactive "Am I Eligible?" Questionnaire */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-base text-slate-100 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{t.serviceDetail.eligibilityTitle}</span>
            </h2>
            <span className={`text-xs font-bold px-3 py-1 rounded-full ${
              isFullyEligible ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-[#E6AF2E]/15 text-[#E6AF2E] border border-[#E6AF2E]/30'
            }`}>
              {fulfilledCount} / {totalCriteria} {language === 'mr' ? 'निकष पूर्ण' : 'Criteria Met'}
            </span>
          </div>

          <div className="space-y-2">
            {eligibilityList.map((crit, idx) => (
              <button
                key={idx}
                onClick={() => toggleCriteria(idx)}
                className={`w-full p-3 rounded-xl border text-left transition flex items-center gap-3 text-xs sm:text-sm ${
                  checkedCriteria[idx]
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                    : 'border-white/10 bg-[#0b0f19] text-slate-400'
                }`}
              >
                <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition ${
                  checkedCriteria[idx] ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-slate-800 border-slate-600'
                }`}>
                  {checkedCriteria[idx] && <Check className="w-3.5 h-3.5" />}
                </div>
                <span className="font-medium">
                  {language === 'mr' ? eligibilityListMr[idx] || crit : crit}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Required Documents List with DigiLocker Integration Status */}
        <div className="space-y-4 pt-4 border-t border-white/10">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-base text-slate-100 flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#E6AF2E]" />
              <span>{t.serviceDetail.docsTitle}</span>
            </h2>
            <span className="text-xs text-slate-400">
              {language === 'mr' ? 'एकदाच अपलोड करा • सर्व सेवांसाठी वापरा' : 'DigiLocker Reusable'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {service.requiredDocuments.map((doc) => {
              const inWallet = userDocuments.some(d => (d.name && d.name.toLowerCase().includes(doc.name.toLowerCase())) || (doc.name && doc.name.toLowerCase().includes(d.name?.toLowerCase() || '')) || doc.id.includes('aadhaar') || doc.id.includes('photo'));
              return (
                <div key={doc.id} className="p-3.5 rounded-2xl bg-[#0b0f19] border border-white/10 flex items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <span className="font-bold text-xs text-slate-200 block">
                      {language === 'mr' ? doc.nameMr : doc.name}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {doc.mandatory ? (language === 'mr' ? 'अनिवार्य कागदपत्र' : 'Mandatory Document') : (language === 'mr' ? 'पर्यायी' : 'Optional')}
                    </span>
                  </div>
                  {inWallet ? (
                    <span className="px-2 py-1 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 rounded-lg text-[10px] font-bold shrink-0 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      In DigiLocker
                    </span>
                  ) : (
                    <span className="px-2 py-1 bg-slate-800 text-slate-300 rounded-lg text-[10px] font-semibold shrink-0">
                      Upload File
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Process Lifecycle Steps */}
        <div className="space-y-4 pt-4 border-t border-white/10">
          <h2 className="font-bold text-base text-slate-100">
            {t.serviceDetail.stepsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            {service.steps.map((stepObj, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-[#0b0f19] border border-white/10 space-y-1">
                <span className="w-6 h-6 rounded-full bg-[#E6AF2E] text-slate-950 font-bold text-xs flex items-center justify-center">
                  {idx + 1}
                </span>
                <p className="text-xs font-semibold text-slate-200 pt-1">
                  {language === 'mr' ? stepObj.titleMr : stepObj.title}
                </p>
                <p className="text-[10px] text-slate-400">
                  {language === 'mr' ? stepObj.descMr : stepObj.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Issuing Authority & Legal Guarantee */}
        <div className="p-4 rounded-2xl bg-[#0b0f19] border border-white/10 text-xs text-slate-300 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Building className="w-4 h-4 text-slate-400 shrink-0" />
            <span>
              {language === 'mr' ? 'सक्षम प्राधिकारी:' : 'Competent Issuing Officer:'} <strong className="text-slate-100">{language === 'mr' ? (service.issuingAuthorityMr || 'सक्षम महसूल अधिकारी / तहसीलदार') : (service.issuingAuthority || 'Competent Revenue Officer / Tahsildar')}</strong>
            </span>
          </div>
          <span className="text-emerald-400 font-bold hidden sm:inline">
            ✓ RTS Act 2015 Protected
          </span>
        </div>

        {/* Final CTA Bar */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-400">
            {language === 'mr' ? 'अर्जासाठी लागणारा वेळ: ~४ मिनिटे' : 'Estimated completion time: ~4 minutes'}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => setActiveView('services')}
              className="w-1/2 sm:w-auto px-4 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-white/10 transition"
            >
              {language === 'mr' ? 'इतर सेवा पहा' : 'Explore Others'}
            </button>

            <button
              id="service-detail-start-app-btn"
              onClick={() => startApplication(service)}
              className="w-1/2 sm:w-auto px-8 py-3 rounded-2xl bg-[#E6AF2E] hover:bg-[#d8a224] text-slate-950 font-black text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition"
            >
              <span>{t.serviceDetail.applyCTA}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

