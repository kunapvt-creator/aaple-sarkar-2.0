import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  FileText, 
  Award, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Download, 
  Printer, 
  Share2, 
  Plus, 
  Eye, 
  ArrowRight, 
  Sparkles,
  ExternalLink,
  ChevronRight,
  UploadCloud,
  FileCheck
} from 'lucide-react';
import { ApplicationRecord } from '../../types';

export const DashboardView: React.FC = () => {
  const { 
    user, 
    applications, 
    certificates, 
    userDocuments, 
    language, 
    t, 
    setActiveView, 
    setViewingCertificate, 
    startApplication 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'applications' | 'certificates' | 'documents'>('applications');
  const [selectedAppId, setSelectedAppId] = useState<string | null>(applications[0]?.id || null);

  const getStatusBadge = (status: ApplicationRecord['status']) => {
    switch (status) {
      case 'approved':
        return <span className="px-2.5 py-1 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 rounded-full text-xs font-bold flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Approved</span>;
      case 'under_review':
        return <span className="px-2.5 py-1 bg-[#E6AF2E]/15 border border-[#E6AF2E]/30 text-[#E6AF2E] rounded-full text-xs font-bold flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#E6AF2E]" /> In Progress</span>;
      case 'action_required':
        return <span className="px-2.5 py-1 bg-rose-500/15 border border-rose-500/30 text-rose-400 rounded-full text-xs font-bold flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> Action Needed</span>;
      default:
        return <span className="px-2.5 py-1 bg-slate-800 text-slate-300 rounded-full text-xs font-semibold">Submitted</span>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Top Welcome Banner */}
      <div className="bg-[#111827] text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-[#E6AF2E] text-slate-950 font-bold text-xs uppercase tracking-wider">
              {t.dashboard.title}
            </span>
            <span className="text-xs text-slate-400">
              Aadhaar: {user.aadhaar}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-100">
            {language === 'mr' ? `सस्नेह नमस्कार, ${user.nameMr}` : `Welcome back, ${user.name}`}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            {user.taluka}, {user.district} • {language === 'mr' ? 'नागरिक प्रोफाईल १००% पूर्ण' : 'Citizen profile 100% verified'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <button
            onClick={() => setActiveView('services')}
            className="px-5 py-2.5 bg-[#E6AF2E] hover:bg-[#d8a224] text-slate-950 text-xs font-bold rounded-xl shadow-xs flex items-center gap-2 transition"
          >
            <Plus className="w-4 h-4" />
            <span>{language === 'mr' ? 'नवीन अर्ज करा' : 'New Application'}</span>
          </button>
          <button
            onClick={() => setActiveView('track_application')}
            className="px-4 py-2.5 bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-white/10 transition"
          >
            {t.nav.track}
          </button>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#111827] p-5 rounded-2xl border border-white/10 shadow-xs space-y-1">
          <span className="text-xs font-semibold text-slate-400">{t.dashboard.tabApplications}</span>
          <div className="text-2xl sm:text-3xl font-black text-slate-100">{applications.length}</div>
          <span className="text-[11px] text-[#E6AF2E] font-semibold block">
            {applications.filter(a => a.status === 'under_review').length} In Progress under RTS Act
          </span>
        </div>

        <div className="bg-[#111827] p-5 rounded-2xl border border-white/10 shadow-xs space-y-1">
          <span className="text-xs font-semibold text-slate-400">{t.dashboard.tabCertificates}</span>
          <div className="text-2xl sm:text-3xl font-black text-slate-100">{certificates.length}</div>
          <span className="text-[11px] text-emerald-400 font-semibold block">
            Digitally Signed & Valid
          </span>
        </div>

        <div className="bg-[#111827] p-5 rounded-2xl border border-white/10 shadow-xs space-y-1">
          <span className="text-xs font-semibold text-slate-400">{t.dashboard.tabDocuments}</span>
          <div className="text-2xl sm:text-3xl font-black text-slate-100">{userDocuments.length}</div>
          <span className="text-[11px] text-sky-400 font-semibold block">
            DigiLocker Reusable
          </span>
        </div>

        <div className="bg-[#111827] p-5 rounded-2xl border border-white/10 shadow-xs space-y-1">
          <span className="text-xs font-semibold text-slate-400">RTS Resolution Time</span>
          <div className="text-2xl sm:text-3xl font-black text-slate-100">3.2 <span className="text-sm font-normal text-slate-400">Days</span></div>
          <span className="text-[11px] text-emerald-400 font-semibold block">
            100% Within statutory SLA
          </span>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <div className="bg-[#111827] rounded-3xl border border-white/10 shadow-xs overflow-hidden">
        <div className="flex border-b border-white/10 bg-[#0b0f19] p-2 gap-2 text-xs sm:text-sm font-bold">
          <button
            onClick={() => setActiveTab('applications')}
            className={`px-4 sm:px-6 py-3 rounded-2xl transition flex items-center gap-2 ${
              activeTab === 'applications'
                ? 'bg-[#111827] text-[#E6AF2E] shadow-xs border border-white/10'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-4 h-4 text-[#E6AF2E]" />
            <span>{t.dashboard.tabApplications} ({applications.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('certificates')}
            className={`px-4 sm:px-6 py-3 rounded-2xl transition flex items-center gap-2 ${
              activeTab === 'certificates'
                ? 'bg-[#111827] text-emerald-400 shadow-xs border border-white/10'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Award className="w-4 h-4 text-emerald-400" />
            <span>{t.dashboard.tabCertificates} ({certificates.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('documents')}
            className={`px-4 sm:px-6 py-3 rounded-2xl transition flex items-center gap-2 ${
              activeTab === 'documents'
                ? 'bg-[#111827] text-sky-400 shadow-xs border border-white/10'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-sky-400" />
            <span>{t.dashboard.tabDocuments} ({userDocuments.length})</span>
          </button>
        </div>

        {/* TAB 1: APPLICATIONS LIST & TIMELINE TRACKER */}
        {activeTab === 'applications' && (
          <div className="p-6 space-y-6">
            <div className="space-y-4">
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="bg-[#0b0f19] hover:bg-[#131b2e] rounded-2xl border border-white/10 p-5 transition shadow-2xs space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-slate-400">{app.id}</span>
                        {getStatusBadge(app.status)}
                      </div>
                      <h3 className="font-bold text-base text-slate-100 mt-1">
                        {language === 'mr' ? app.serviceNameMr : app.serviceName}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {language === 'mr' ? app.departmentMr : app.department} • Applied on {app.appliedDate}
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <span className="text-[11px] text-slate-400 block">Current Desk Officer:</span>
                      <span className="text-xs font-bold text-slate-200">{app.currentOfficer}</span>
                      <div className="text-[11px] font-semibold text-[#E6AF2E] mt-0.5">
                        SLA: {app.slaDaysRemaining} days remaining
                      </div>
                    </div>
                  </div>

                  {/* Multi-Stage Visual Stepper */}
                  <div className="pt-3 border-t border-white/10">
                    <div className="text-xs font-bold text-slate-300 mb-2">Application Progression Timeline:</div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {app.timeline.map((step, idx) => (
                        <div 
                          key={idx}
                          className={`p-3 rounded-xl border text-xs space-y-1 ${
                            step.status === 'completed'
                              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                              : step.status === 'in_progress'
                              ? 'bg-[#E6AF2E]/10 border-[#E6AF2E]/40 text-[#E6AF2E]'
                              : 'bg-[#111827] border-white/10 text-slate-500'
                          }`}
                        >
                          <div className="flex items-center justify-between font-bold">
                            <span>Stage {idx + 1}</span>
                            <span className="text-[10px]">
                              {step.status === 'completed' ? '✓ Completed' : step.status === 'in_progress' ? '● In Progress' : 'Pending'}
                            </span>
                          </div>
                          <div className="font-semibold text-slate-200">
                            {language === 'mr' ? step.stageMr : step.stage}
                          </div>
                          <div className="text-[10px] text-slate-400">{step.date}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Action links */}
                  <div className="pt-2 flex items-center justify-between text-xs">
                    <button
                      onClick={() => setActiveView('track_application')}
                      className="font-bold text-[#E6AF2E] hover:text-[#f3c354] flex items-center gap-1"
                    >
                      <span>{language === 'mr' ? 'सविस्तर ट्रॅकिंग पहा' : 'View Full Details & Audit Trail'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>

                    {app.status === 'approved' && (
                      <button
                        onClick={() => {
                          const cert = certificates.find(c => c.applicationId === app.id);
                          if (cert) setViewingCertificate(cert);
                        }}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg flex items-center gap-1 transition"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download Certificate</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: ISSUED CERTIFICATES VAULT */}
        {activeTab === 'certificates' && (
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="bg-[#0b0f19] rounded-2xl border border-white/10 p-5 space-y-4 hover:border-[#E6AF2E]/50 transition shadow-2xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="px-2 py-0.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold rounded-md uppercase">
                        Digitally Verified
                      </span>
                      <h3 className="font-bold text-base text-slate-100 mt-1">
                        {language === 'mr' ? cert.serviceNameMr : cert.serviceName}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {cert.certificateNumber}
                      </p>
                    </div>

                    <Award className="w-8 h-8 text-[#E6AF2E] shrink-0" />
                  </div>

                  <div className="bg-[#111827] p-3 rounded-xl border border-white/10 text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Issued On:</span>
                      <span className="font-semibold text-slate-200">{cert.issuedDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Valid Until:</span>
                      <span className="font-bold text-emerald-400">{cert.validUntil}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Issuing Office:</span>
                      <span className="font-semibold text-slate-200">{cert.taluka}, {cert.district}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2">
                    <button
                      onClick={() => setViewingCertificate(cert)}
                      className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-xs rounded-xl flex items-center gap-1.5 border border-white/10 transition"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{t.dashboard.viewCert}</span>
                    </button>

                    <button
                      onClick={() => setViewingCertificate(cert)}
                      className="px-3.5 py-2 bg-[#E6AF2E] hover:bg-[#d8a224] text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 transition"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{t.dashboard.downloadPdf}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: MY DOCUMENTS WALLET (DIGILOCKER 2.0 INTEGRATION) */}
        {activeTab === 'documents' && (
          <div className="p-6 space-y-6">
            <div className="bg-[#E6AF2E]/10 border border-[#E6AF2E]/30 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-[#E6AF2E] shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-100">
                    {language === 'mr' ? 'माझे शासकीय कागदपत्र पाकीट (DigiLocker Linked)' : 'My Documents Wallet (DigiLocker Linked)'}
                  </h4>
                  <p className="text-slate-300 mt-0.5">
                    {language === 'mr'
                      ? 'येथे पडताळलेली कागदपत्रे सर्व २८०+ सेवांसाठी १-क्लिकमध्ये जोडता येतात. पुन्हा स्कॅन करण्याची गरज नाही.'
                      : 'Verified documents are auto-reusable across all public applications with 256-bit encryption.'}
                  </p>
                </div>
              </div>

              <button
                onClick={() => alert('DigiLocker Sync Complete! All 4 documents verified.')}
                className="px-4 py-2 bg-[#E6AF2E] hover:bg-[#d8a224] text-slate-950 font-bold rounded-xl shadow-xs shrink-0 transition"
              >
                Sync DigiLocker
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {userDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-[#0b0f19] rounded-2xl border border-white/10 p-4 space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center text-slate-300">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-xs sm:text-sm text-slate-100">
                          {language === 'mr' ? doc.nameMr : doc.name}
                        </h4>
                        <span className="text-[10px] text-slate-400">
                          {doc.documentNumber}
                        </span>
                      </div>
                    </div>

                    <span className="px-2 py-0.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold rounded-md flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      Verified
                    </span>
                  </div>

                  <div className="text-[11px] text-slate-400 flex items-center justify-between pt-2 border-t border-white/10">
                    <span>Uploaded: {doc.uploadedDate}</span>
                    <button 
                      onClick={() => alert(`Viewing ${doc.name}`)}
                      className="text-[#E6AF2E] font-bold hover:underline"
                    >
                      Preview File
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

