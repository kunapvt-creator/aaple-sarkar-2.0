import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  HelpCircle, 
  PhoneCall, 
  Mail, 
  MessageSquare, 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp, 
  ExternalLink,
  Clock,
  Sparkles
} from 'lucide-react';

export const HelpCenterView: React.FC = () => {
  const { language, t, setIsUxCaseStudyOpen } = useApp();

  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What is the Maharashtra Right to Public Services (RTS) Act 2015?',
      qMr: 'महाराष्ट्र लोकसेवा हक्क कायदा २०१५ काय आहे?',
      a: 'The RTS Act guarantees every citizen of Maharashtra the statutory right to receive public services within a prescribed time limit (SLA). If a service is delayed without valid reason, citizens can file a First Appeal directly to the Sub-Divisional Officer (SDO) or Appellate Authority.',
      aMr: 'हा कायदा महाराष्ट्रातील प्रत्येक नागरिकाला पारदर्शक, कार्यक्षम आणि विहित मुदतीत शासकीय सेवा मिळण्याचा कायदेशीर हक्क प्रदान करतो. मुदतीत सेवा न मिळाल्यास प्रथम अपिलीय अधिकाऱ्यांकडे थेट दाद मागता येते.'
    },
    {
      q: 'Do I need to submit physical copies of documents after applying online?',
      qMr: 'ऑनलाइन अर्ज केल्यानंतर कार्यालयात कागदपत्रांची प्रत्यक्ष प्रत जमा करावी लागते का?',
      a: 'No! Aaple Sarkar 2.0 is 100% faceless and paperless. All certificates generated on this portal contain a verifiable cryptographic digital signature (DSC) and QR code, valid in all banks, courts, and universities.',
      aMr: 'नाही! आपले सरकार २.० प्रणाली पूर्णपणे ऑनलाइन व फेसलेस आहे. जारी केलेले सर्व दाखले डिजिटल स्वाक्षरीत असल्याने प्रत्यक्ष कार्यालयात जाण्याची आवश्यकता नाही.'
    },
    {
      q: 'How does the "My Documents Wallet" work?',
      qMr: '"माझे कागदपत्र पाकीट" (Documents Wallet) कसे काम करते?',
      a: 'Once you verify your Aadhaar or upload your standard documents (Electricity bill, Ration card, Marksheets), they are saved securely in your personal vault. You can apply for any of the 280+ state services with a single click without re-scanning files.',
      aMr: 'एकदा आधार पडताळणी किंवा आवश्यक कागदपत्रे जोडल्यानंतर ती सुरक्षितरीत्या सेव्ह राहतात. कोणत्याही नवीन सेवेसाठी पुन्हा कागदपत्रे स्कॅन न करता थेट १-क्लिकमध्ये जोडता येतात.'
    },
    {
      q: 'What should I do if my application exceeds the statutory timeline?',
      qMr: 'माझा अर्ज विहित मुदतीपेक्षा जास्त काळ प्रलंबित राहिल्यास काय करावे?',
      a: 'Use the "Raise RTS Escalation" button in the Application Tracker. Your case will be automatically escalated to the First Appellate Officer (SDO/Tahsildar) with statutory tracking under Section 18 of RTS Act.',
      aMr: 'अॅप्लिकेशन ट्रॅकरमधील "लोकसेवा हक्क अपील" बटनावर क्लिक करा. आपला अर्ज आपोआप संबंधित प्रथम अपिलीय अधिकाऱ्यांकडे सुनावणीसाठी वर्ग केला जाईल.'
    },
    {
      q: 'Is the 1 Rupee Crop Insurance (Fasal Bima) valid for all crops?',
      qMr: '१ रुपयात पीक विमा योजना सर्व पिकांसाठी लागू आहे का?',
      a: 'Yes, under the Government of Maharashtra notification, farmers only pay a nominal token fee of ₹1 per application, and the state government covers the entire remaining premium for all notified Kharif and Rabi crops.',
      aMr: 'होय, महाराष्ट्र शासनाच्या निर्णयानुसार शेतकऱ्यांना केवळ १ रुपयात सर्व अधिसूचित खरीप व रब्बी पिकांसाठी सर्वसमावेशक विमा संरक्षण मिळते.'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Top Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E6AF2E]/15 text-[#E6AF2E] text-xs font-bold border border-[#E6AF2E]/30">
          <HelpCircle className="w-3.5 h-3.5 text-[#E6AF2E]" />
          <span>{language === 'mr' ? 'नागरिक साहाय्य व तक्रार निवारण' : 'Citizen Help & Grievance Redressal'}</span>
        </div>
        <h1 className="text-3xl font-black text-slate-100 tracking-tight">
          {t.nav.help}
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
          {language === 'mr' 
            ? '२४x७ टोल-फ्री हेल्पलाइन, लोकसेवा हक्क (RTS) मार्गदर्शन व वारंवार विचारले जाणारे प्रश्न'
            : '24x7 bilingual helpline, Maharashtra RTS Act guidelines, and instant answers.'}
        </p>
      </div>

      {/* 24x7 Helpdesk Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-[#111827] border border-white/10 shadow-xs space-y-2 text-center">
          <div className="w-10 h-10 rounded-xl bg-[#E6AF2E]/15 text-[#E6AF2E] flex items-center justify-center mx-auto">
            <PhoneCall className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-sm text-slate-100">
            {language === 'mr' ? 'टोल-फ्री हेल्पलाइन' : 'Toll-Free Helpline'}
          </h3>
          <p className="text-base font-black text-[#E6AF2E] font-mono">1800 120 8040</p>
          <span className="text-[10px] text-slate-400 block">Available 24x7 in Marathi & English</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#111827] border border-white/10 shadow-xs space-y-2 text-center">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto">
            <MessageSquare className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-sm text-slate-100">
            {language === 'mr' ? 'व्हॉट्सअॅप साहाय्य' : 'WhatsApp Bot Assistant'}
          </h3>
          <p className="text-base font-black text-emerald-400 font-mono">+91 94220 00000</p>
          <span className="text-[10px] text-slate-400 block">Instant status & document guidance</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#111827] border border-white/10 shadow-xs space-y-2 text-center">
          <div className="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center mx-auto">
            <Mail className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-sm text-slate-100">
            {language === 'mr' ? 'ईमेल साहाय्यता' : 'DIT Support Email'}
          </h3>
          <p className="text-xs font-bold text-sky-400 font-mono break-all">support.aaplesarkar@maharashtra.gov.in</p>
          <span className="text-[10px] text-slate-400 block">Official Government Helpdesk</span>
        </div>
      </div>

      {/* FAQs Section */}
      <div className="bg-[#111827] rounded-3xl border border-white/10 p-6 sm:p-8 space-y-4 shadow-xs">
        <h2 className="text-lg font-bold text-slate-100 mb-2">
          {language === 'mr' ? 'नेहमी विचारले जाणारे प्रश्न (FAQ)' : 'Frequently Asked Questions'}
        </h2>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border border-white/10 rounded-2xl overflow-hidden transition"
            >
              <button
                onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                className="w-full p-4 text-left flex items-center justify-between gap-3 bg-[#0b0f19] hover:bg-[#131b2e] transition font-bold text-xs sm:text-sm text-slate-200"
              >
                <span>{language === 'mr' ? faq.qMr : faq.q}</span>
                {expandedFaq === idx ? <ChevronUp className="w-4 h-4 text-[#E6AF2E] shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
              </button>

              {expandedFaq === idx && (
                <div className="p-4 bg-[#111827] text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/10 animate-in fade-in duration-150">
                  {language === 'mr' ? faq.aMr : faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Trigger Card */}
      <div className="p-6 rounded-3xl bg-[#0b0f19] border border-white/10 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <div className="flex items-center gap-2 justify-center sm:justify-start">
            <Sparkles className="w-4 h-4 text-[#E6AF2E] fill-[#E6AF2E]" />
            <span className="text-xs font-bold text-[#E6AF2E]">UI/UX Competition Redesign Spec</span>
          </div>
          <h3 className="font-bold text-base text-white">Want to understand the complete UX thinking behind this portal?</h3>
          <p className="text-xs text-slate-400">Review the problem statement, persona mapping, design tokens, and WCAG AA accessibility audit.</p>
        </div>

        <button
          onClick={() => setIsUxCaseStudyOpen(true)}
          className="px-6 py-3 bg-[#E6AF2E] hover:bg-[#d8a224] text-slate-950 font-bold text-xs rounded-xl shadow-xs shrink-0 transition"
        >
          View UX Case Study
        </button>
      </div>
    </div>
  );
};

