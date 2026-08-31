import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  ShieldCheck, 
  UploadCloud, 
  FileText, 
  CreditCard, 
  QrCode, 
  Printer, 
  Clock,
  Download,
  AlertCircle,
  Zap,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ApplicationRecord } from '../../types';

export const ApplicationFlowView: React.FC = () => {
  const { 
    activeApplicationService, 
    user, 
    userDocuments, 
    applications, 
    setApplications, 
    setActiveView, 
    language, 
    t,
    addNotification
  } = useApp();

  const service = activeApplicationService;

  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState({
    fullName: user.name,
    fullNameMr: user.nameMr,
    mobile: user.mobile,
    email: user.email,
    aadhaar: user.aadhaar,
    district: user.district,
    taluka: user.taluka,
    village: user.village,
    pincode: user.pincode,
    // Dynamic fields
    purpose: 'College Scholarship Admission',
    annualIncome: '180000',
    casteSubcategory: 'Kunbi (OBC-24)',
    landGatNumber: '142/B',
    businessName: 'Shivaji Enterprise & Retail',
    applicantRelation: 'Self',
  });

  const [attachedDocs, setAttachedDocs] = useState<{ [key: string]: boolean }>({
    'aadhaar': true,
    'photo': true,
    'electricity': true,
    'income-proof': true,
  });

  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedApp, setSubmittedApp] = useState<ApplicationRecord | null>(null);

  if (!service) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-[#E6AF2E] mx-auto" />
        <h2 className="text-xl font-bold text-slate-100">No active application selected</h2>
        <button
          onClick={() => setActiveView('services')}
          className="px-6 py-2.5 bg-[#E6AF2E] text-slate-950 font-bold rounded-xl text-xs"
        >
          Browse Citizen Services
        </button>
      </div>
    );
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAutoFill = () => {
    setFormData({
      fullName: user.name,
      fullNameMr: user.nameMr,
      mobile: user.mobile,
      email: user.email,
      aadhaar: user.aadhaar,
      district: user.district,
      taluka: user.taluka,
      village: user.village,
      pincode: user.pincode,
      purpose: 'College Scholarship (MahaDBT)',
      annualIncome: '180000',
      casteSubcategory: 'Kunbi (OBC-24)',
      landGatNumber: '142/B',
      businessName: 'Shivaji Enterprise',
      applicantRelation: 'Self',
    });
  };

  const toggleAttachDoc = (docId: string) => {
    setAttachedDocs(prev => ({
      ...prev,
      [docId]: !prev[docId]
    }));
  };

  const handleFinalSubmit = () => {
    setIsSubmitting(true);

    setTimeout(() => {
      const newAppId = `MH-${service.id.substring(0, 3).toUpperCase()}-2026-${Math.floor(10000 + Math.random() * 90000)}`;
      const newApp: ApplicationRecord = {
        id: newAppId,
        serviceId: service.id,
        serviceName: service.name,
        serviceNameMr: service.nameMr,
        department: service.department,
        departmentMr: service.departmentMr,
        appliedDate: new Date().toISOString().split('T')[0],
        expectedCompletionDate: new Date(Date.now() + service.processingDays * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'under_review',
        currentStage: language === 'mr' ? 'मंडळ अधिकारी तपासणी' : 'Under Talathi / SDO Scrutiny',
        currentOfficer: 'Shri. S. K. Deshmukh (SDO Office)',
        slaDaysRemaining: service.processingDays,
        feePaid: service.fee,
        timeline: [
          {
            stage: 'Application Submitted Online',
            stageMr: 'ऑनलाइन अर्ज यशस्वीरीत्या सादर केला',
            date: new Date().toLocaleDateString('en-GB'),
            status: 'completed',
            remarks: 'Digital submission received via Aaple Sarkar 2.0 portal.'
          },
          {
            stage: 'Desk Scrutiny & Document Verification',
            stageMr: 'कागदपत्र तपासणी व छाननी',
            date: 'In Progress',
            status: 'in_progress',
            remarks: 'Assigned to Competent Revenue Officer.'
          },
          {
            stage: 'Digital Signature & Certificate Issuance',
            stageMr: 'डिजिटल स्वाक्षरी व दाखला निर्गमित',
            date: 'Pending',
            status: 'pending',
            remarks: 'Final DSC authorization.'
          }
        ]
      };

      setApplications(prev => [newApp, ...prev]);
      setSubmittedApp(newApp);
      setIsSubmitting(false);
      setStep(5);

      // Trigger Confetti Celebration
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });

      addNotification({
        title: language === 'mr' ? 'नवीन अर्ज यशस्वीरित्या सादर' : 'Application Submitted Successfully',
        message: `${service.name} application registered with Application ID ${newAppId}.`,
        time: 'Just now',
        read: false,
        type: 'status_update'
      });
    }, 1200);
  };

  const stepsHeaders = [
    { num: 1, title: language === 'mr' ? '१. वैयक्तिक माहिती' : '1. Personal Details' },
    { num: 2, title: language === 'mr' ? '२. सेवा तपशील' : '2. Specifics' },
    { num: 3, title: language === 'mr' ? '३. कागदपत्रे' : '3. Documents' },
    { num: 4, title: language === 'mr' ? '४. पुनरावलोकन व फी' : '4. Review & Pay' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Top Banner with Service Name */}
      <div className="bg-[#111827] border border-white/10 text-white p-6 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#E6AF2E]">
            {language === 'mr' ? 'महाराष्ट्र लोकसेवा हक्क कायदा २०१५ अर्ज' : 'Official RTS Act 2015 Application Form'}
          </span>
          <h1 className="text-xl sm:text-2xl font-black text-white">
            {language === 'mr' ? service.nameMr : service.name}
          </h1>
          <p className="text-xs text-slate-400">
            {language === 'mr' ? service.departmentMr : service.department} • Statutory Fee: {service.fee === 0 ? 'Free' : `₹${service.fee}`}
          </p>
        </div>

        {step < 5 && (
          <button
            onClick={handleAutoFill}
            className="px-3.5 py-2 bg-[#E6AF2E]/15 hover:bg-[#E6AF2E]/25 text-[#E6AF2E] border border-[#E6AF2E]/30 rounded-xl text-xs font-bold flex items-center gap-1.5 transition shrink-0"
          >
            <Zap className="w-3.5 h-3.5 fill-[#E6AF2E]" />
            <span>{language === 'mr' ? 'माहिती ऑटो-फिल करा' : 'Auto-Fill from Profile'}</span>
          </button>
        )}
      </div>

      {/* 4 Step Visual Progress Stepper */}
      {step < 5 && (
        <div className="bg-[#111827] p-4 rounded-2xl border border-white/10 shadow-xs">
          <div className="grid grid-cols-4 gap-2 text-center text-xs">
            {stepsHeaders.map(s => (
              <div 
                key={s.num}
                className={`py-2 px-1 rounded-xl transition font-semibold ${
                  step === s.num 
                    ? 'bg-[#E6AF2E] text-slate-950 font-bold shadow-xs' 
                    : step > s.num 
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                    : 'bg-[#0b0f19] text-slate-500 border border-white/5'
                }`}
              >
                <span className="hidden sm:inline">{s.title}</span>
                <span className="sm:hidden">{s.num}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* STEP 1: PERSONAL & CONTACT INFORMATION */}
      {step === 1 && (
        <div className="bg-[#111827] rounded-3xl border border-white/10 p-6 sm:p-8 space-y-6 shadow-xs animate-in fade-in duration-200">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div>
              <h2 className="text-lg font-bold text-slate-100">{t.formWizard.step1}</h2>
              <p className="text-xs text-slate-400">Applicant identity and permanent residential address</p>
            </div>
            <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/15 px-2.5 py-1 rounded-full border border-emerald-500/30">
              Aadhaar Verified
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-bold text-slate-300 block mb-1.5">Full Name (English) *</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => handleInputChange('fullName', e.target.value)}
                className="w-full p-3 bg-[#0b0f19] border border-white/15 rounded-xl text-slate-100 focus:bg-[#0f172a] focus:border-[#E6AF2E] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1.5">संपूर्ण नाव (मराठी) *</label>
              <input
                type="text"
                value={formData.fullNameMr}
                onChange={(e) => handleInputChange('fullNameMr', e.target.value)}
                className="w-full p-3 bg-[#0b0f19] border border-white/15 rounded-xl text-slate-100 focus:bg-[#0f172a] focus:border-[#E6AF2E] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1.5">Mobile Number (SMS Updates) *</label>
              <input
                type="tel"
                value={formData.mobile}
                onChange={(e) => handleInputChange('mobile', e.target.value)}
                className="w-full p-3 bg-[#0b0f19] border border-white/15 rounded-xl text-slate-100 focus:bg-[#0f172a] focus:border-[#E6AF2E] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1.5">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="w-full p-3 bg-[#0b0f19] border border-white/15 rounded-xl text-slate-100 focus:bg-[#0f172a] focus:border-[#E6AF2E] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1.5">District / जिल्हा *</label>
              <input
                type="text"
                value={formData.district}
                onChange={(e) => handleInputChange('district', e.target.value)}
                className="w-full p-3 bg-[#0b0f19] border border-white/15 rounded-xl text-slate-100 focus:bg-[#0f172a] focus:border-[#E6AF2E] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1.5">Taluka / तालुका *</label>
              <input
                type="text"
                value={formData.taluka}
                onChange={(e) => handleInputChange('taluka', e.target.value)}
                className="w-full p-3 bg-[#0b0f19] border border-white/15 rounded-xl text-slate-100 focus:bg-[#0f172a] focus:border-[#E6AF2E] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1.5">Village / Ward / गाव *</label>
              <input
                type="text"
                value={formData.village}
                onChange={(e) => handleInputChange('village', e.target.value)}
                className="w-full p-3 bg-[#0b0f19] border border-white/15 rounded-xl text-slate-100 focus:bg-[#0f172a] focus:border-[#E6AF2E] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1.5">Pincode / पिनकोड *</label>
              <input
                type="text"
                value={formData.pincode}
                onChange={(e) => handleInputChange('pincode', e.target.value)}
                className="w-full p-3 bg-[#0b0f19] border border-white/15 rounded-xl text-slate-100 focus:bg-[#0f172a] focus:border-[#E6AF2E] focus:outline-hidden"
              />
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              onClick={() => setStep(2)}
              className="px-6 py-3 rounded-2xl bg-[#E6AF2E] hover:bg-[#d8a224] text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-xs transition"
            >
              <span>{t.formWizard.nextStep}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: SERVICE-SPECIFIC INFORMATION */}
      {step === 2 && (
        <div className="bg-[#111827] rounded-3xl border border-white/10 p-6 sm:p-8 space-y-6 shadow-xs animate-in fade-in duration-200">
          <div className="pb-4 border-b border-white/10">
            <h2 className="text-lg font-bold text-slate-100">{t.formWizard.step2}</h2>
            <p className="text-xs text-slate-400">Service-specific parameters and required declarations</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-bold text-slate-300 block mb-1.5">Application Purpose / उद्देश *</label>
              <select
                value={formData.purpose}
                onChange={(e) => handleInputChange('purpose', e.target.value)}
                className="w-full p-3 bg-[#0b0f19] border border-white/15 rounded-xl text-slate-100 focus:bg-[#0f172a] focus:border-[#E6AF2E] focus:outline-hidden"
              >
                <option value="College Scholarship Admission" className="bg-[#0b0f19]">College Scholarship / Admission (MahaDBT)</option>
                <option value="Government Job Recruitment" className="bg-[#0b0f19]">Government Job Recruitment (MPSC)</option>
                <option value="Farming / Crop Subsidy" className="bg-[#0b0f19]">Farming / Crop Subsidy</option>
                <option value="Bank Loan / Business Setup" className="bg-[#0b0f19]">Bank Loan / Business Setup</option>
                <option value="General Statutory Record" className="bg-[#0b0f19]">General Statutory Record</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1.5">Applicant Relationship *</label>
              <select
                value={formData.applicantRelation}
                onChange={(e) => handleInputChange('applicantRelation', e.target.value)}
                className="w-full p-3 bg-[#0b0f19] border border-white/15 rounded-xl text-slate-100 focus:bg-[#0f172a] focus:border-[#E6AF2E] focus:outline-hidden"
              >
                <option value="Self" className="bg-[#0b0f19]">Self (स्वतः)</option>
                <option value="Son/Daughter" className="bg-[#0b0f19]">Son / Daughter (मुलगा / मुलगी)</option>
                <option value="Spouse" className="bg-[#0b0f19]">Spouse (पती / पत्नी)</option>
                <option value="Parent" className="bg-[#0b0f19]">Parent (आई / वडील)</option>
              </select>
            </div>

            {service.id === 'income-certificate' && (
              <div>
                <label className="font-bold text-slate-300 block mb-1.5">Annual Family Income (₹) *</label>
                <input
                  type="number"
                  value={formData.annualIncome}
                  onChange={(e) => handleInputChange('annualIncome', e.target.value)}
                  className="w-full p-3 bg-[#0b0f19] border border-white/15 rounded-xl text-slate-100 focus:bg-[#0f172a] focus:border-[#E6AF2E] focus:outline-hidden"
                />
              </div>
            )}

            {service.id === 'caste-certificate' && (
              <div>
                <label className="font-bold text-slate-300 block mb-1.5">Sub-Caste Category & Sr. No *</label>
                <input
                  type="text"
                  value={formData.casteSubcategory}
                  onChange={(e) => handleInputChange('casteSubcategory', e.target.value)}
                  className="w-full p-3 bg-[#0b0f19] border border-white/15 rounded-xl text-slate-100 focus:bg-[#0f172a] focus:border-[#E6AF2E] focus:outline-hidden"
                />
              </div>
            )}

            {service.id === '7-12-extract' && (
              <div>
                <label className="font-bold text-slate-300 block mb-1.5">Survey / Gat Number *</label>
                <input
                  type="text"
                  value={formData.landGatNumber}
                  onChange={(e) => handleInputChange('landGatNumber', e.target.value)}
                  className="w-full p-3 bg-[#0b0f19] border border-white/15 rounded-xl text-slate-100 focus:bg-[#0f172a] focus:border-[#E6AF2E] focus:outline-hidden"
                />
              </div>
            )}

            {service.id === 'gumasta-license' && (
              <div>
                <label className="font-bold text-slate-300 block mb-1.5">Shop / Enterprise Trade Name *</label>
                <input
                  type="text"
                  value={formData.businessName}
                  onChange={(e) => handleInputChange('businessName', e.target.value)}
                  className="w-full p-3 bg-[#0b0f19] border border-white/15 rounded-xl text-slate-100 focus:bg-[#0f172a] focus:border-[#E6AF2E] focus:outline-hidden"
                />
              </div>
            )}
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button
              onClick={() => setStep(1)}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-white/10 text-slate-300 font-semibold text-xs transition"
            >
              {t.formWizard.prevStep}
            </button>
            <button
              onClick={() => setStep(3)}
              className="px-6 py-3 rounded-2xl bg-[#E6AF2E] hover:bg-[#d8a224] text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-xs transition"
            >
              <span>{t.formWizard.nextStep}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: DOCUMENT ATTACHMENT VIA WALLET & UPLOAD */}
      {step === 3 && (
        <div className="bg-[#111827] rounded-3xl border border-white/10 p-6 sm:p-8 space-y-6 shadow-xs animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10">
            <div>
              <h2 className="text-lg font-bold text-slate-100">{t.formWizard.step3}</h2>
              <p className="text-xs text-slate-400">1-click attach from DigiLocker wallet with zero rescanning</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/15 px-3 py-1 rounded-xl border border-emerald-500/30">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>DigiLocker Linked</span>
            </div>
          </div>

          <div className="space-y-3">
            {service.requiredDocuments.map((doc) => {
              const isAttached = attachedDocs[doc.id] ?? true;
              return (
                <div 
                  key={doc.id}
                  className={`p-4 rounded-2xl border transition flex items-center justify-between ${
                    isAttached ? 'border-emerald-500/40 bg-emerald-500/10' : 'border-white/10 bg-[#0b0f19]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                      isAttached ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {isAttached ? <Check className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-slate-100">
                        {language === 'mr' ? doc.nameMr : doc.name}
                      </h4>
                      <p className="text-[11px] text-slate-400">
                        {isAttached ? 'Attached from Verified DigiLocker Wallet (PDF/256-bit)' : 'Not attached yet'}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleAttachDoc(doc.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                      isAttached ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-rose-500/20 hover:text-rose-300' : 'bg-[#E6AF2E] text-slate-950 hover:bg-[#d8a224]'
                    }`}
                  >
                    {isAttached ? 'Attached ✓' : '+ Attach Document'}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Drag and Drop secondary file uploader */}
          <div className="border-2 border-dashed border-white/15 hover:border-[#E6AF2E]/50 rounded-2xl p-6 text-center space-y-2 bg-[#0b0f19] transition">
            <UploadCloud className="w-8 h-8 text-slate-500 mx-auto" />
            <p className="text-xs font-semibold text-slate-300">
              Need to attach an additional document? Drag & drop or <span className="text-[#E6AF2E] underline">Browse File</span>
            </p>
            <p className="text-[10px] text-slate-500">PDF, JPG or PNG up to 5MB</p>
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button
              onClick={() => setStep(2)}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-white/10 text-slate-300 font-semibold text-xs transition"
            >
              {t.formWizard.prevStep}
            </button>
            <button
              onClick={() => setStep(4)}
              className="px-6 py-3 rounded-2xl bg-[#E6AF2E] hover:bg-[#d8a224] text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-xs transition"
            >
              <span>{t.formWizard.nextStep}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: REVIEW & INSTANT PAYMENT */}
      {step === 4 && (
        <div className="bg-[#111827] rounded-3xl border border-white/10 p-6 sm:p-8 space-y-6 shadow-xs animate-in fade-in duration-200">
          <div className="pb-4 border-b border-white/10">
            <h2 className="text-lg font-bold text-slate-100">{t.formWizard.step4}</h2>
            <p className="text-xs text-slate-400">Review application summary and complete statutory government payment</p>
          </div>

          {/* Summary Box */}
          <div className="bg-[#0b0f19] rounded-2xl p-4 border border-white/10 space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-slate-500 block text-[10px]">Applicant Name:</span>
                <span className="font-bold text-slate-200">{formData.fullName}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Mobile / Aadhaar:</span>
                <span className="font-semibold text-slate-300">{formData.mobile} • {formData.aadhaar}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Service Applied:</span>
                <span className="font-bold text-slate-200">{service.name}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Location:</span>
                <span className="font-semibold text-slate-300">{formData.village}, {formData.taluka}, {formData.district}</span>
              </div>
            </div>
          </div>

          {/* Transparent Fee Breakdown */}
          <div className="p-4 rounded-2xl bg-[#E6AF2E]/10 border border-[#E6AF2E]/30 space-y-2 text-xs">
            <div className="flex justify-between text-slate-300">
              <span>Statutory Government Processing Fee:</span>
              <span className="font-semibold text-slate-100">₹{service.fee}</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>MahaOnline Portal User Facilitation:</span>
              <span className="font-semibold text-slate-100">₹0.00 (Waived)</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>GST @ 0% (Public Service Exemption):</span>
              <span className="font-semibold text-slate-100">₹0.00</span>
            </div>
            <div className="pt-2 border-t border-[#E6AF2E]/20 flex justify-between font-bold text-slate-100 text-sm">
              <span>Total Payable Amount:</span>
              <span className="text-emerald-400 text-base">₹{service.fee}</span>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="space-y-3">
            <label className="font-bold text-xs text-slate-300 block">Select Payment Mode:</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setPaymentMethod('upi')}
                className={`p-3 rounded-xl border text-center transition ${
                  paymentMethod === 'upi' ? 'border-[#E6AF2E] bg-[#E6AF2E]/15 text-[#E6AF2E] font-bold ring-2 ring-[#E6AF2E]/50' : 'border-white/10 bg-[#0b0f19] text-slate-400'
                }`}
              >
                <QrCode className="w-5 h-5 mx-auto mb-1 text-[#E6AF2E]" />
                <span className="text-xs">UPI / QR Code</span>
              </button>
              <button
                onClick={() => setPaymentMethod('card')}
                className={`p-3 rounded-xl border text-center transition ${
                  paymentMethod === 'card' ? 'border-[#E6AF2E] bg-[#E6AF2E]/15 text-[#E6AF2E] font-bold ring-2 ring-[#E6AF2E]/50' : 'border-white/10 bg-[#0b0f19] text-slate-400'
                }`}
              >
                <CreditCard className="w-5 h-5 mx-auto mb-1 text-slate-400" />
                <span className="text-xs">Debit / Credit Card</span>
              </button>
              <button
                onClick={() => setPaymentMethod('netbanking')}
                className={`p-3 rounded-xl border text-center transition ${
                  paymentMethod === 'netbanking' ? 'border-[#E6AF2E] bg-[#E6AF2E]/15 text-[#E6AF2E] font-bold ring-2 ring-[#E6AF2E]/50' : 'border-white/10 bg-[#0b0f19] text-slate-400'
                }`}
              >
                <FileText className="w-5 h-5 mx-auto mb-1 text-slate-400" />
                <span className="text-xs">Net Banking</span>
              </button>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button
              onClick={() => setStep(3)}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-white/10 text-slate-300 font-semibold text-xs transition"
            >
              {t.formWizard.prevStep}
            </button>
            <button
              id="form-final-submit-btn"
              disabled={isSubmitting}
              onClick={handleFinalSubmit}
              className="px-8 py-3 rounded-2xl bg-[#E6AF2E] hover:bg-[#d8a224] text-slate-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-md transition disabled:opacity-50"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  <span>Processing Application...</span>
                </span>
              ) : (
                <span>{t.formWizard.submitApp} (Pay ₹{service.fee})</span>
              )}
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: SUCCESS CONFIRMATION & APPLICATION ID RECEIPT */}
      {step === 5 && submittedApp && (
        <div className="bg-[#111827] rounded-3xl border-2 border-emerald-500/50 p-6 sm:p-10 space-y-6 shadow-xl text-center animate-in zoom-in-95 duration-200">
          <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-1">
            <h2 className="text-2xl font-black text-slate-100">
              {language === 'mr' ? 'आपला अर्ज यशस्वीरीत्या सादर झाला आहे!' : 'Application Submitted Successfully!'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              {language === 'mr'
                ? 'महाराष्ट्र लोकसेवा हक्क कायदा २०१५ अंतर्गत अर्जाची नोंदणी झाली आहे.'
                : 'Your statutory application has been officially registered with the Government of Maharashtra.'}
            </p>
          </div>

          {/* Highlight Application ID */}
          <div className="bg-[#0b0f19] border border-white/10 text-white p-5 rounded-2xl max-w-md mx-auto space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#E6AF2E]">
              Application Tracking ID
            </span>
            <div className="text-2xl font-mono font-black text-white">
              {submittedApp.id}
            </div>
            <p className="text-[11px] text-slate-400">
              SMS acknowledgment sent to {formData.mobile}
            </p>
          </div>

          {/* Next Steps Box */}
          <div className="bg-[#0b0f19] p-4 rounded-2xl border border-white/10 max-w-md mx-auto text-left text-xs space-y-2">
            <div className="font-bold text-slate-200 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#E6AF2E]" />
              <span>What happens next?</span>
            </div>
            <ul className="text-slate-400 space-y-1 text-[11px]">
              <li>1. Desk officer will verify digital records within {service.processingDays} days.</li>
              <li>2. You will receive WhatsApp and SMS alerts on every stage update.</li>
              <li>3. Once approved, download digitally signed certificate directly here.</li>
            </ul>
          </div>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => {
                setActiveView('track_application');
              }}
              className="w-full sm:w-auto px-6 py-2.5 bg-[#E6AF2E] hover:bg-[#d8a224] text-slate-950 font-bold text-xs rounded-xl shadow-xs transition"
            >
              Track Application Status
            </button>
            <button
              onClick={() => setActiveView('dashboard')}
              className="w-full sm:w-auto px-6 py-2.5 bg-slate-800 hover:bg-slate-700 border border-white/10 text-slate-200 font-semibold text-xs rounded-xl transition"
            >
              Go to Citizen Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

