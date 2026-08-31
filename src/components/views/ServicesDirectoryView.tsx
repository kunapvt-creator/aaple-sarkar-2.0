import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SERVICES_DATA, SERVICE_CATEGORIES } from '../../data/servicesData';
import { 
  Search, 
  Filter, 
  Clock, 
  ArrowRight, 
  CheckCircle2, 
  Building, 
  Sparkles,
  IndianRupee,
  Layers
} from 'lucide-react';
import { ServiceCategory } from '../../types';

export const ServicesDirectoryView: React.FC = () => {
  const { language, t, navigateToService, startApplication, userArchetype } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');

  const departments = Array.from(new Set(SERVICES_DATA.map(s => s.department)));

  const filteredServices = SERVICES_DATA.filter((service) => {
    // Category match
    if (selectedCategory !== 'all' && service.category !== selectedCategory) {
      return false;
    }
    // Department match
    if (selectedDepartment !== 'all' && service.department !== selectedDepartment) {
      return false;
    }
    // Search query match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchesName = service.name.toLowerCase().includes(q) || service.nameMr.includes(q);
      const matchesTagline = service.tagline.toLowerCase().includes(q) || service.taglineMr.includes(q);
      const matchesDept = service.department.toLowerCase().includes(q) || service.departmentMr.includes(q);
      const matchesDesc = service.description.toLowerCase().includes(q) || service.descriptionMr.includes(q);
      return matchesName || matchesTagline || matchesDept || matchesDesc;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Directory Top Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6AF2E]/10 border border-[#E6AF2E]/30 text-[#E6AF2E] text-xs font-bold mb-2 shadow-xs">
            <Layers className="w-3.5 h-3.5 text-[#E6AF2E]" />
            <span>{language === 'mr' ? 'सर्व २८०+ शासकीय नागरिक सेवा' : 'All 280+ Public Citizen Services'}</span>
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">
            {t.nav.services}
          </h1>
          <p className="text-xs sm:text-sm text-white/60 mt-1">
            {language === 'mr' 
              ? 'श्रेणी किंवा विभागानुसार सेवा शोधा आणि थेट घरबसल्या ऑनलाइन अर्ज करा' 
              : 'Browse or filter through official services by life event, category, or department.'}
          </p>
        </div>

        {/* Universal Search Input */}
        <div className="w-full md:w-96 relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'mr' ? 'सेवा किंवा दाखला शोधा...' : 'Search by service name or keyword...'}
            className="w-full pl-10 pr-4 py-2.5 bg-[#111827] border border-white/10 rounded-xl text-xs sm:text-sm text-white placeholder:text-white/40 focus:outline-hidden focus:border-[#E6AF2E] shadow-xl"
          />
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-[#111827] p-5 rounded-2xl border border-white/10 shadow-lg space-y-4">
        {/* Category Pills */}
        <div>
          <span className="text-[11px] font-bold text-white/50 uppercase tracking-wider block mb-2">
            {language === 'mr' ? 'सेवा प्रवर्ग (Category):' : 'Filter by Service Goal:'}
          </span>
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-xl transition ${
                selectedCategory === 'all'
                  ? 'bg-[#E6AF2E] text-black font-bold shadow-md shadow-amber-500/20'
                  : 'bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/5'
              }`}
            >
              {language === 'mr' ? 'सर्व सेवा' : 'All Categories'} ({SERVICES_DATA.length})
            </button>
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl transition ${
                  selectedCategory === cat.id
                    ? 'bg-[#E6AF2E] text-black font-bold shadow-md shadow-amber-500/20'
                    : 'bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/5'
                }`}
              >
                {language === 'mr' ? cat.nameMr : cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Department Filter Bar */}
        <div className="pt-3 border-t border-white/5 flex flex-wrap items-center gap-3 text-xs">
          <span className="font-bold text-white/70 flex items-center gap-1.5">
            <Building className="w-3.5 h-3.5 text-[#E6AF2E]" />
            {language === 'mr' ? 'शासकीय विभाग:' : 'Government Department:'}
          </span>
          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="bg-[#030712] border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white font-medium focus:outline-hidden focus:border-[#E6AF2E]"
          >
            <option value="all">{language === 'mr' ? 'सर्व विभाग (All Departments)' : 'All Departments'}</option>
            {departments.map((dept, idx) => (
              <option key={idx} value={dept}>{dept}</option>
            ))}
          </select>

          <span className="text-white/40 text-xs ml-auto">
            {filteredServices.length} {language === 'mr' ? 'सेवा उपलब्ध' : 'services matched'}
          </span>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            className="bg-[#111827] rounded-2xl border border-white/10 p-5 shadow-lg hover:border-[#E6AF2E]/50 transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/5 text-white/70 border border-white/10">
                  {language === 'mr' ? service.departmentMr : service.department}
                </span>
                <span className="text-xs font-bold text-white">
                  {service.fee === 0 ? (language === 'mr' ? 'मोफत' : 'Free') : `₹${service.fee}`}
                </span>
              </div>

              <h3 className="font-bold text-base text-white mb-1 leading-snug">
                {language === 'mr' ? service.nameMr : service.name}
              </h3>
              <p className="text-xs text-white/60 line-clamp-2 mb-4">
                {language === 'mr' ? service.taglineMr : service.tagline}
              </p>

              <div className="space-y-1.5 text-xs text-white/50 pb-4 border-b border-white/5">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-white/40" />
                  <span>
                    {language === 'mr' ? 'निकाली काढण्याचा कालावधी:' : 'SLA Timeline:'} <strong className="text-white">{service.processingDays} {language === 'mr' ? 'दिवस' : 'days'}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>
                    {service.requiredDocuments.length} {language === 'mr' ? 'आवश्यक कागदपत्रे' : 'Required Documents'}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between gap-2">
              <button
                onClick={() => navigateToService(service.id)}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-white/80 hover:text-white hover:bg-white/10 border border-white/10 transition"
              >
                {t.popularServices.viewDetails}
              </button>
              <button
                onClick={() => startApplication(service)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[#E6AF2E] hover:bg-[#E6AF2E]/90 text-black shadow-md shadow-amber-500/20 flex items-center gap-1.5 transition"
              >
                <span>{t.popularServices.applyNow}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
