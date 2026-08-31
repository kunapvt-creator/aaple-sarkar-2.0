import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SEWA_KENDRAS } from '../../data/kendrasData';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Search, 
  CheckCircle2, 
  ExternalLink, 
  Navigation,
  Building,
  UserCheck
} from 'lucide-react';

export const SewaKendraView: React.FC = () => {
  const { language, t } = useApp();

  const [selectedDistrict, setSelectedDistrict] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const districts = Array.from(new Set(SEWA_KENDRAS.map(k => k.district)));

  const filteredKendras = SEWA_KENDRAS.filter(k => {
    if (selectedDistrict !== 'all' && k.district !== selectedDistrict) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        k.name.toLowerCase().includes(q) ||
        k.nameMr.includes(q) ||
        k.taluka.toLowerCase().includes(q) ||
        k.address.toLowerCase().includes(q) ||
        k.operatorName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E6AF2E]/15 text-[#E6AF2E] text-xs font-bold border border-[#E6AF2E]/30">
          <MapPin className="w-3.5 h-3.5 text-[#E6AF2E]" />
          <span>{language === 'mr' ? 'जवळचे महा-ई-सेवा केंद्र' : 'Nearby Maha e-Sewa Kendra Network'}</span>
        </div>
        <h1 className="text-3xl font-black text-slate-100 tracking-tight">
          {t.nav.kendras}
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
          {language === 'mr'
            ? 'आपल्या परिसरातील अधिकृत आपले सरकार सेवा केंद्र शोधा आणि प्रत्यक्ष साहाय्य मिळवा'
            : 'Find your nearest government-authorized Sewa Kendra for offline biometric assistance, document scanning, and certificate printing.'}
        </p>
      </div>

      {/* Search and District Filter Controls */}
      <div className="bg-[#111827] p-4 rounded-2xl border border-white/10 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto text-xs">
          <span className="font-bold text-slate-300">
            {language === 'mr' ? 'जिल्हा निवडा:' : 'Select District:'}
          </span>
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="bg-[#0b0f19] border border-white/15 rounded-xl px-3 py-2 text-slate-200 font-medium focus:outline-hidden focus:border-[#E6AF2E]"
          >
            <option value="all" className="bg-[#0b0f19]">{language === 'mr' ? 'सर्व जिल्हे (All Districts)' : 'All Districts'}</option>
            {districts.map((d, i) => (
              <option key={i} value={d} className="bg-[#0b0f19]">{d}</option>
            ))}
          </select>
        </div>

        <div className="w-full md:w-80 relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'mr' ? 'तालुका किंवा केंद्राचे नाव शोधा...' : 'Search taluka, address or center...'}
            className="w-full pl-10 pr-4 py-2 bg-[#0b0f19] border border-white/15 rounded-xl text-xs text-slate-100 placeholder:text-slate-500 focus:outline-hidden focus:border-[#E6AF2E]"
          />
        </div>
      </div>

      {/* Kendras Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredKendras.map((kendra) => (
          <div
            key={kendra.id}
            className="bg-[#111827] rounded-2xl border border-white/10 p-5 space-y-4 shadow-xs hover:border-[#E6AF2E]/50 transition"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="px-2 py-0.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold rounded-md">
                  Govt Authorized Kendra
                </span>
                <h3 className="font-bold text-base text-slate-100 mt-1">
                  {language === 'mr' ? kendra.nameMr : kendra.name}
                </h3>
                <p className="text-xs text-slate-400">
                  {kendra.taluka}, {kendra.district} • {kendra.pincode}
                </p>
              </div>

              <div className="w-8 h-8 rounded-xl bg-[#E6AF2E]/15 text-[#E6AF2E] flex items-center justify-center shrink-0">
                <Building className="w-4 h-4" />
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-300 bg-[#0b0f19] p-3 rounded-xl border border-white/10">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                <span>{language === 'mr' ? kendra.addressMr : kendra.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>{kendra.timing}</span>
              </div>
              <div className="flex items-center gap-2">
                <UserCheck className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>Operator: {kendra.operatorName}</span>
              </div>
            </div>

            {/* Services Supported Tags */}
            <div className="flex flex-wrap gap-1 text-[10px]">
              {(kendra.servicesOffered || ['Certificates', 'DigiLocker', 'Revenue', 'Aadhaar e-KYC', 'Print & Scan']).map((serv, idx) => (
                <span key={idx} className="px-2 py-0.5 bg-slate-800 text-slate-300 rounded-md font-medium">
                  {serv}
                </span>
              ))}
            </div>

            {/* Bottom Actions */}
            <div className="pt-2 flex items-center justify-between gap-2">
              <a
                href={`tel:${kendra.phone}`}
                className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl flex items-center gap-1.5 border border-white/10 transition"
              >
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>{kendra.phone}</span>
              </a>

              <a
                href={`https://maps.google.com/?q=${kendra.latitude || 18.5204},${kendra.longitude || 73.8567}`}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-2 bg-[#E6AF2E] hover:bg-[#d8a224] text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 transition shadow-xs"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

