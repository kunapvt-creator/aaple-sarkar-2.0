import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Search, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Building, 
  ShieldCheck, 
  UserCheck, 
  Download, 
  PhoneCall, 
  MessageSquare,
  AlertTriangle,
  FileText
} from 'lucide-react';

export const TrackApplicationView: React.FC = () => {
  const { 
    applications, 
    certificates, 
    setViewingCertificate, 
    language, 
    t,
    setActiveView 
  } = useApp();

  const [searchAppId, setSearchAppId] = useState<string>('MH-REV-2026-84920');
  const [activeApp, setActiveApp] = useState(applications[0] || null);
  const [appealSubmitted, setAppealSubmitted] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const found = applications.find(a => a.id.toLowerCase() === searchAppId.toLowerCase().trim());
    if (found) {
      setActiveApp(found);
    } else {
      // Create instant realistic simulated lookup
      setActiveApp({
        id: searchAppId.toUpperCase(),
        serviceId: 'income-certificate',
        serviceName: 'Income Certificate (Revenue Department)',
        serviceNameMr: 'उत्पन्नाचा दाखला (महसूल विभाग)',
        department: 'Revenue & Forest Department',
        departmentMr: 'महसूल व वन विभाग',
        appliedDate: '2026-03-01',
        expectedCompletionDate: '2026-03-05',
        status: 'under_review',
        currentStage: 'Field Inspection & SDO Scrutiny',
        currentOfficer: 'Shri. S. V. Kulkarni (SDO Office Pune)',
        slaDaysRemaining: 2,
        feePaid: 33,
        timeline: [
          {
            stage: 'Application Submitted Online',
            stageMr: 'ऑनलाइन अर्ज यशस्वीरीत्या सादर केला',
            date: '01 Mar 2026, 11:30 AM',
            status: 'completed',
            remarks: 'Applicant e-KYC completed successfully.'
          },
          {
            stage: 'Talathi Desk Verification',
            stageMr: 'तलाठी दफ्तर कागदपत्र तपासणी',
            date: '02 Mar 2026, 04:15 PM',
            status: 'completed',
            remarks: 'Annual income report verified with local records.'
          },
          {
            stage: 'SDO Approval & Digital Signature',
            stageMr: 'सक्षम अधिकारी स्वाक्षरी',
            date: 'In Progress',
            status: 'in_progress',
            remarks: 'DSC Signing pending with Sub-Divisional Officer.'
          },
          {
            stage: 'Certificate Delivery',
            stageMr: 'प्रमाणपत्र वितरण',
            date: 'Expected 05 Mar 2026',
            status: 'pending',
            remarks: 'Direct download enabled upon signing.'
          }
        ]
      });
    }
  };

  const handleRaiseAppeal = () => {
    setAppealSubmitted(true);
    alert(language === 'mr' 
      ? 'महाराष्ट्र लोकसेवा हक्क कायदा कलम १८ अन्वये प्रथम अपील यशस्वीरीत्या नोंदवले गेले आहे. प्रथम अपिलीय अधिकारी: उपविभागीय अधिकारी (SDO).' 
      : 'First Appeal registered successfully under Section 18 of Maharashtra RTS Act, 2015. Assigned to First Appellate Officer: Sub-Divisional Officer (SDO).');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Tracker Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-black text-slate-100 tracking-tight">
          {t.tracker.title}
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
          {t.tracker.subtitle}
        </p>
      </div>

      {/* Application Lookup Box */}
      <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchAppId}
              onChange={(e) => setSearchAppId(e.target.value)}
              placeholder="e.g. MH-REV-2026-84920"
              className="w-full pl-12 pr-4 py-3.5 bg-[#0b0f19] border border-white/15 rounded-2xl text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-hidden focus:border-[#E6AF2E] font-mono shadow-xs"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3.5 bg-[#E6AF2E] hover:bg-[#d8a224] text-slate-950 font-bold text-xs sm:text-sm rounded-2xl shadow-xs transition"
          >
            {t.tracker.searchBtn}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mt-3 text-xs text-slate-400">
          <span>{language === 'mr' ? 'उदाहरणे:' : 'Try sample tracking IDs:'}</span>
          {applications.map(app => (
            <button
              key={app.id}
              type="button"
              onClick={() => {
                setSearchAppId(app.id);
                setActiveApp(app);
              }}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg font-mono text-[11px] border border-white/10 transition"
            >
              {app.id}
            </button>
          ))}
        </div>
      </form>

      {/* Main Status & Accountability Card */}
      {activeApp && (
        <div className="bg-[#111827] rounded-3xl border border-white/10 p-6 sm:p-8 space-y-6 shadow-xs animate-in fade-in duration-200">
          {/* Top Status Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <span className="font-mono text-xs font-bold text-[#E6AF2E] block">
                Application #{activeApp.id}
              </span>
              <h2 className="text-xl font-black text-slate-100 mt-0.5">
                {language === 'mr' ? activeApp.serviceNameMr : activeApp.serviceName}
              </h2>
              <p className="text-xs text-slate-400">
                {language === 'mr' ? activeApp.departmentMr : activeApp.department} • Applied on {activeApp.appliedDate}
              </p>
            </div>

            <div className="text-left sm:text-right bg-[#0b0f19] p-3 rounded-2xl border border-white/10 shrink-0">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">RTS SLA Clock</span>
              <span className="text-xs font-bold text-[#E6AF2E] flex items-center gap-1 sm:justify-end mt-0.5">
                <Clock className="w-3.5 h-3.5 text-[#E6AF2E]" />
                {activeApp.slaDaysRemaining} Days Remaining
              </span>
              <span className="text-[10px] text-slate-400 block">Target: {activeApp.expectedCompletionDate}</span>
            </div>
          </div>

          {/* Assigned Officer & Accountability Box */}
          <div className="p-4 rounded-2xl bg-[#E6AF2E]/10 border border-[#E6AF2E]/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#E6AF2E]/20 flex items-center justify-center text-[#E6AF2E] shrink-0">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Active Scrutiny Officer (सक्षम अधिकारी):</span>
                <span className="font-bold text-slate-100 text-sm">{activeApp.currentOfficer}</span>
                <p className="text-[11px] text-slate-300">Sub-Divisional Revenue Magistrate Office</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 bg-[#111827] border border-[#E6AF2E]/40 rounded-lg text-[#E6AF2E] font-semibold">
                Designated Competent Authority
              </span>
            </div>
          </div>

          {/* Multi-Stage Visual Stepper Timeline */}
          <div className="space-y-4 pt-2">
            <h3 className="font-bold text-sm text-slate-200">
              {language === 'mr' ? 'सविस्तर कार्यप्रणाली प्रगती' : 'Progress Audit Trail'}
            </h3>

            <div className="space-y-3">
              {activeApp.timeline.map((step, idx) => (
                <div 
                  key={idx}
                  className={`p-4 rounded-2xl border transition flex items-start gap-4 ${
                    step.status === 'completed'
                      ? 'border-emerald-500/30 bg-emerald-500/10'
                      : step.status === 'in_progress'
                      ? 'border-[#E6AF2E]/50 bg-[#E6AF2E]/10 shadow-xs ring-1 ring-[#E6AF2E]/40'
                      : 'border-white/10 bg-[#0b0f19]'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    step.status === 'completed'
                      ? 'bg-emerald-600 text-white'
                      : step.status === 'in_progress'
                      ? 'bg-[#E6AF2E] text-slate-950 font-bold'
                      : 'bg-slate-800 text-slate-400'
                  }`}>
                    {step.status === 'completed' ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                  </div>

                  <div className="flex-1 space-y-0.5 text-xs">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-slate-100 text-sm">
                        {language === 'mr' ? step.stageMr : step.stage}
                      </h4>
                      <span className="text-[11px] font-semibold text-slate-400">
                        {step.date}
                      </span>
                    </div>
                    <p className="text-slate-300">{step.remarks}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action CTAs: Download Certificate or Raise RTS Appeal */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
            {activeApp.status === 'approved' ? (
              <button
                onClick={() => {
                  const cert = certificates.find(c => c.applicationId === activeApp.id) || certificates[0];
                  setViewingCertificate(cert);
                }}
                className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-xs flex items-center justify-center gap-2 transition"
              >
                <Download className="w-4 h-4" />
                <span>Download Digitally Signed Certificate</span>
              </button>
            ) : (
              <div className="text-xs text-slate-400">
                Estimated completion by <strong className="text-slate-200">{activeApp.expectedCompletionDate}</strong>
              </div>
            )}

            <button
              onClick={handleRaiseAppeal}
              className="w-full sm:w-auto px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl border border-white/10 flex items-center justify-center gap-1.5 transition"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-[#E6AF2E]" />
              <span>{language === 'mr' ? 'लोकसेवा हक्क (RTS) तक्रार / अपील' : 'Raise RTS Act Escalation / Grievance'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

