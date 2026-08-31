import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShieldCheck, 
  PhoneCall, 
  Mail, 
  FileCheck, 
  ExternalLink, 
  Lock, 
  HeartHandshake,
  CheckCircle,
  Clock,
  Sparkles
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { language, t, setActiveView, setIsUxCaseStudyOpen, setIsAccessibilityOpen } = useApp();

  return (
    <footer className="bg-black text-slate-300 pt-12 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top Highlight: Trust and RTS Act Guarantee Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 rounded-2xl bg-white/5 border border-white/10 mb-12">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#E6AF2E]/10 border border-[#E6AF2E]/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#E6AF2E]" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">
                {language === 'mr' ? 'लोकसेवा हक्क कायदा २०१५ हमी' : 'Maharashtra RTS Act, 2015'}
              </h4>
              <p className="text-xs text-white/50 mt-0.5">
                {language === 'mr' 
                  ? 'प्रत्येक सेवेचा विहित कालावधी कायद्याने निश्चित. विलंबास जबाबदार अधिकाऱ्यांवर दंड आकारणी.' 
                  : 'Time-bound statutory delivery. Non-compliance escalates automatically to Appellate Officers.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">
                {language === 'mr' ? 'डिजीलॉकर व आधार २.० सुरक्षितता' : 'DigiLocker & Aadhaar 2.0 Secure'}
              </h4>
              <p className="text-xs text-white/50 mt-0.5">
                {language === 'mr'
                  ? '२५६-बिट एन्क्रिप्शन. एकाच वेळी कागदपत्रे जोडून सर्व शासकीय कामांसाठी पुनर्वापर.'
                  : '256-bit encryption. Stored documents are reusable without repeated physical submissions.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center shrink-0">
              <PhoneCall className="w-5 h-5 text-sky-400" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">
                {language === 'mr' ? '२४x७ नागरिक हेल्पलाइन १८०० १२० ८०४०' : '24x7 Helpline: 1800 120 8040'}
              </h4>
              <p className="text-xs text-white/50 mt-0.5">
                {language === 'mr'
                  ? 'मराठी व इंग्रजी भाषेत टोल-फ्री साहाय्य आणि व्हॉट्सअॅप बॉट सपोर्ट उपलब्ध.'
                  : 'Toll-free bilingual support, WhatsApp assistance bot and Sewa Kendra network.'}
              </p>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-10 border-b border-white/10 text-xs">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[#E6AF2E] flex items-center justify-center text-black font-black text-xs font-serif shadow-xs">
                महा
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                {t.portalName}
              </span>
            </div>
            <p className="text-white/50 leading-relaxed max-w-sm mb-4">
              {language === 'mr'
                ? 'महाराष्ट्र शासनाचा नागरिक-केंद्रित सार्वजनिक सेवा वितरण प्रकल्प. सर्व शासकीय दाखले, योजना व परवानग्या एकाच छताखाली.'
                : 'A flagship digital transformation initiative by the Government of Maharashtra providing transparent, frictionless public services to 120M+ citizens.'}
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsUxCaseStudyOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E6AF2E]/15 text-[#E6AF2E] hover:bg-[#E6AF2E]/25 border border-[#E6AF2E]/30 font-semibold transition"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>UI/UX Case Study</span>
              </button>
              <button
                onClick={() => setIsAccessibilityOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 text-white/80 hover:bg-white/10 border border-white/10 transition"
              >
                <span>{t.nav.accessibility}</span>
              </button>
            </div>
          </div>

          <div>
            <h5 className="font-bold text-white text-sm mb-3">
              {language === 'mr' ? 'नागरिक सेवा' : 'Citizen Services'}
            </h5>
            <ul className="space-y-2 text-white/50">
              <li>
                <button onClick={() => setActiveView('services')} className="hover:text-white transition">
                  {language === 'mr' ? 'उत्पन्नाचा दाखला' : 'Income Certificate'}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('services')} className="hover:text-white transition">
                  {language === 'mr' ? 'जात प्रमाणपत्र व पडताळणी' : 'Caste Certificate'}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('services')} className="hover:text-white transition">
                  {language === 'mr' ? 'अधिवास दाखला (Domicile)' : 'Domicile Certificate'}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('services')} className="hover:text-white transition">
                  {language === 'mr' ? 'डिजिटल ७/१२ उतारा' : '7/12 & 8A Land Records'}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('services')} className="hover:text-white transition">
                  {language === 'mr' ? '१ रुपयात पीक विमा' : '1 Rupee Fasal Bima'}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('services')} className="hover:text-white transition">
                  {language === 'mr' ? 'गुमास्ता नोंदणी' : 'Gumasta Business License'}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-white text-sm mb-3">
              {language === 'mr' ? 'माझे खाते' : 'My Aaple Sarkar'}
            </h5>
            <ul className="space-y-2 text-white/50">
              <li>
                <button onClick={() => setActiveView('my_applications')} className="hover:text-white transition">
                  {t.dashboard.tabApplications}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('my_certificates')} className="hover:text-white transition">
                  {t.dashboard.tabCertificates}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('my_documents')} className="hover:text-white transition">
                  {t.dashboard.tabDocuments}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('track_application')} className="hover:text-white transition">
                  {t.nav.track}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('service_finder')} className="hover:text-white transition">
                  {t.nav.finder}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('sewa_kendra')} className="hover:text-white transition">
                  {t.nav.kendras}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-white text-sm mb-3">
              {language === 'mr' ? 'मदत व कायदेशीर' : 'Help & Legal'}
            </h5>
            <ul className="space-y-2 text-white/50">
              <li>
                <button onClick={() => setActiveView('help_center')} className="hover:text-white transition">
                  {language === 'mr' ? 'नेहमी विचारले जाणारे प्रश्न (FAQ)' : 'Frequently Asked Questions'}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('help_center')} className="hover:text-white transition">
                  {language === 'mr' ? 'लोकसेवा हक्क (RTS) अपील' : 'RTS Grievance / Appeal'}
                </button>
              </li>
              <li>
                <span className="text-white/40">WCAG 2.1 AA Compliant</span>
              </li>
              <li>
                <span className="text-white/40">STQC Certified Portal</span>
              </li>
              <li>
                <span className="text-white/40">MahaOnline / DIT Maharashtra</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Disclaimer */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-xs">
          <p>
            © 2026 Government of Maharashtra • Directorate of Information Technology (DIT) & MahaOnline. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <span>Designed for Bharat • Powered by Citizen-First UX</span>
            <span>Version 2.0.4 (2026 Edition)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
