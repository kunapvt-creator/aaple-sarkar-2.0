import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  X, 
  Download, 
  Printer, 
  Share2, 
  CheckCircle2, 
  ShieldCheck, 
  QrCode, 
  Sparkles,
  Building,
  Award
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const CertificateModal: React.FC = () => {
  const { viewingCertificate, setViewingCertificate, language } = useApp();

  if (!viewingCertificate) return null;

  const handleDownload = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 }
    });
    window.print();
  };

  const handleShare = () => {
    const text = `Verified Maharashtra Government Digital Certificate: ${viewingCertificate.serviceName} (${viewingCertificate.certificateNumber}) - Issued to ${viewingCertificate.beneficiaryName}.`;
    if (navigator.share) {
      navigator.share({
        title: viewingCertificate.serviceName,
        text,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text);
      alert(language === 'mr' ? 'प्रमाणपत्र लिंक कॉपी झाली!' : 'Certificate details copied to clipboard!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#030712]/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-[#0b1329] rounded-3xl shadow-2xl border border-white/10 w-full max-w-3xl overflow-hidden flex flex-col max-h-[95vh] text-slate-100"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-modal-title"
      >
        {/* Top Modal Controls */}
        <div className="bg-[#070d1e] text-white p-4 sm:p-5 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#E6AF2E]/20 border border-[#E6AF2E]/40 flex items-center justify-center text-[#E6AF2E]">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 id="cert-modal-title" className="font-bold text-sm sm:text-base text-white">
                {language === 'mr' ? 'अधिकृत डिजिटल दाखला (Certificate Viewer)' : 'Official Digital Certificate Viewer'}
              </h3>
              <p className="text-[11px] text-slate-400">
                {viewingCertificate.certificateNumber}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="px-3 py-1.5 rounded-lg bg-[#E6AF2E] hover:bg-[#F27D26] text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-sm transition"
              title="Download / Print PDF"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{language === 'mr' ? 'डाऊनलोड PDF' : 'Download PDF'}</span>
            </button>

            <button
              onClick={handleShare}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 transition border border-white/10"
              title="Share Certificate"
            >
              <Share2 className="w-4 h-4" />
            </button>

            <button
              onClick={() => setViewingCertificate(null)}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition border border-white/10"
              aria-label="Close certificate viewer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable High-Fidelity Maharashtra Government Certificate View */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-[#030712] flex justify-center">
          <div 
            id="printable-certificate"
            className="w-full max-w-2xl bg-[#fffef9] border-8 border-double border-amber-900/60 p-6 sm:p-10 rounded-xl shadow-2xl relative text-slate-900 font-serif"
          >
            {/* Watermark Crest */}
            <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none select-none">
              <span className="text-[120px] font-black">महाराष्ट्र</span>
            </div>

            {/* Header Insignia */}
            <div className="text-center pb-4 border-b-2 border-amber-900/30 space-y-1">
              <div className="inline-block px-3 py-0.5 bg-amber-100 border border-amber-300 rounded text-[10px] font-sans font-bold text-amber-900 uppercase tracking-widest mb-1">
                Government of Maharashtra • महाराष्ट्र शासन
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-amber-950 tracking-tight font-sans">
                {language === 'mr' ? viewingCertificate.serviceNameMr : viewingCertificate.serviceName}
              </h2>
              <p className="text-xs text-slate-600 font-sans">
                {language === 'mr' ? viewingCertificate.issuingAuthorityMr : viewingCertificate.issuingAuthority}
              </p>
              <div className="text-[11px] font-mono text-slate-500 pt-1 font-sans">
                Certificate No: <span className="font-bold text-slate-900">{viewingCertificate.certificateNumber}</span>
              </div>
            </div>

            {/* Body */}
            <div className="py-6 space-y-4 text-xs sm:text-sm leading-relaxed text-slate-800">
              <p>
                {language === 'mr' 
                  ? 'प्रमाणित करण्यात येते की, खालील तपशिलानुसार अर्जदाराची सर्व आवश्यक कागदपत्रे व नोंदी सक्षम अधिकाऱ्यांमार्फत तपासण्यात आल्या असून हे अधिकृत प्रमाणपत्र जारी करण्यात येत आहे.' 
                  : 'This is to certify that based on the official records and digital verification under the Maharashtra Right to Public Services Act, this statutory certificate is granted to the individual named below:'}
              </p>

              <div className="bg-white/90 border border-amber-200/80 rounded-xl p-4 space-y-2 font-sans text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-slate-500 block text-[10px]">Beneficiary Name / नाव:</span>
                    <span className="font-bold text-slate-900 text-sm">
                      {language === 'mr' ? viewingCertificate.beneficiaryNameMr : viewingCertificate.beneficiaryName}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">Issued Date / तारीख:</span>
                    <span className="font-semibold text-slate-800">{viewingCertificate.issuedDate}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                  <div>
                    <span className="text-slate-500 block text-[10px]">District & Taluka / जिल्हा व तालुका:</span>
                    <span className="font-semibold text-slate-800">{viewingCertificate.taluka}, {viewingCertificate.district}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">Validity / मुदत:</span>
                    <span className="font-bold text-emerald-700">{viewingCertificate.validUntil}</span>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-slate-600 italic">
                {language === 'mr'
                  ? 'टीप: हे प्रमाणपत्र डिजिटल स्वाक्षरीत असल्याने कोणत्याही प्रत्यक्ष सही-शिक्क्याची आवश्यकता नाही. खालील क्यूआर कोड स्कॅन करून सत्यता पडताळता येईल.'
                  : 'Note: This is a digitally signed statutory document. It does not require any manual physical seal or signature. It is valid in all Courts, Educational Institutions, and Government Banks.'}
              </p>
            </div>

            {/* Bottom Verification & QR Code & Digital Signature */}
            <div className="pt-4 border-t-2 border-amber-900/30 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 bg-white p-1 rounded-lg border border-slate-300 shadow-xs flex items-center justify-center">
                  {/* High quality SVG QR Representation */}
                  <div className="w-full h-full bg-slate-900 p-1 flex items-center justify-center rounded text-white">
                    <QrCode className="w-10 h-10 text-[#E6AF2E]" />
                  </div>
                </div>
                <div className="text-[10px] text-slate-600">
                  <span className="font-bold text-slate-900 block flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    MahaOnline Verified QR
                  </span>
                  <span>Scan to verify integrity</span>
                  <span className="text-[9px] text-slate-400 block font-mono">App ID: {viewingCertificate.applicationId}</span>
                </div>
              </div>

              <div className="text-center sm:text-right">
                <div className="inline-block p-2 bg-emerald-50 border border-emerald-300 rounded-lg text-[10px] text-emerald-900">
                  <span className="font-bold flex items-center justify-center sm:justify-end gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    Digitally Signed via DSC
                  </span>
                  <span className="text-[9px] text-slate-500 font-mono block mt-0.5">
                    {viewingCertificate.digitalSignatureHash.substring(0, 32)}...
                  </span>
                </div>
                <div className="text-[10px] font-bold text-slate-800 mt-1">
                  Competent Issuing Officer, Govt of Maharashtra
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Bottom Actions */}
        <div className="p-4 bg-[#070d1e] border-t border-white/10 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            Stored securely in your Aaple Sarkar Certificate Vault
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-[#E6AF2E] hover:bg-[#F27D26] text-slate-950 font-bold text-xs rounded-xl shadow-sm flex items-center gap-1.5 transition"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{language === 'mr' ? 'प्रिंट / डाऊनलोड करा' : 'Print / Download'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
