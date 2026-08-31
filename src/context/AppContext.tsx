import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Language, 
  ActiveView, 
  ServiceItem, 
  ApplicationRecord, 
  CertificateRecord, 
  WalletDocument, 
  NotificationItem, 
  AccessibilitySettings, 
  UserArchetype 
} from '../types';
import { SERVICES_DATA } from '../data/servicesData';
import { 
  INITIAL_USER, 
  INITIAL_APPLICATIONS, 
  INITIAL_CERTIFICATES, 
  INITIAL_WALLET_DOCUMENTS, 
  INITIAL_NOTIFICATIONS 
} from '../data/mockUserData';
import { TRANSLATIONS } from '../data/translations';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof TRANSLATIONS.en;
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  selectedService: ServiceItem | null;
  setSelectedService: (service: ServiceItem | null) => void;
  navigateToService: (serviceId: string) => void;
  startApplication: (service: ServiceItem) => void;
  
  // User & Archetype
  user: typeof INITIAL_USER;
  userArchetype: UserArchetype;
  setUserArchetype: (arch: UserArchetype) => void;
  
  // Data lists
  applications: ApplicationRecord[];
  certificates: CertificateRecord[];
  documents: WalletDocument[];
  notifications: NotificationItem[];
  
  // Actions
  addNewApplication: (app: ApplicationRecord) => void;
  resolveActionRequired: (appId: string) => void;
  addWalletDocument: (doc: WalletDocument) => void;
  markNotificationAsRead: (notifId: string) => void;
  
  // Tracking
  trackedApplicationId: string;
  setTrackedApplicationId: (id: string) => void;
  activeTrackedApp: ApplicationRecord | null;
  trackApplicationById: (id: string) => boolean;
  
  // Modals & Overlays
  isVoiceSearchOpen: boolean;
  setIsVoiceSearchOpen: (open: boolean) => void;
  isAccessibilityOpen: boolean;
  setIsAccessibilityOpen: (open: boolean) => void;
  isUxCaseStudyOpen: boolean;
  setIsUxCaseStudyOpen: (open: boolean) => void;
  viewingCertificate: CertificateRecord | null;
  setViewingCertificate: (cert: CertificateRecord | null) => void;
  
  // Accessibility
  accessibility: AccessibilitySettings;
  updateAccessibility: (settings: Partial<AccessibilitySettings>) => void;
  readTextAloud: (text: string) => void;
  stopReadingAloud: () => void;
  isSpeaking: boolean;
  
  // Device Simulation Mode
  deviceMode: 'desktop' | 'mobile';
  setDeviceMode: (mode: 'desktop' | 'mobile') => void;
  toggleDeviceMode: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(SERVICES_DATA[0]);
  const [user, setUser] = useState(INITIAL_USER);
  const [userArchetype, setUserArchetype] = useState<UserArchetype>('general');
  
  const [applications, setApplications] = useState<ApplicationRecord[]>(INITIAL_APPLICATIONS);
  const [certificates, setCertificates] = useState<CertificateRecord[]>(INITIAL_CERTIFICATES);
  const [documents, setDocuments] = useState<WalletDocument[]>(INITIAL_WALLET_DOCUMENTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  
  const [trackedApplicationId, setTrackedApplicationId] = useState<string>('MH-REV-2026-89421');
  const [activeTrackedApp, setActiveTrackedApp] = useState<ApplicationRecord | null>(INITIAL_APPLICATIONS[0]);
  
  const [isVoiceSearchOpen, setIsVoiceSearchOpen] = useState(false);
  const [isAccessibilityOpen, setIsAccessibilityOpen] = useState(false);
  const [isUxCaseStudyOpen, setIsUxCaseStudyOpen] = useState(false);
  const [viewingCertificate, setViewingCertificate] = useState<CertificateRecord | null>(null);
  
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const [accessibility, setAccessibility] = useState<AccessibilitySettings>({
    fontScale: 1,
    highContrast: false,
    screenReaderActive: false,
    reducedMotion: false,
    dyslexiaFont: false,
    keyboardNavActive: false,
    soundFeedback: true,
  });

  const t = TRANSLATIONS[language];

  // Apply accessibility settings to HTML root
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--app-font-scale', accessibility.fontScale.toString());
    root.lang = language;
    
    if (accessibility.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }

    if (accessibility.reducedMotion) {
      root.classList.add('reduced-motion');
    } else {
      root.classList.remove('reduced-motion');
    }
  }, [accessibility, language]);

  const updateAccessibility = (settings: Partial<AccessibilitySettings>) => {
    setAccessibility(prev => ({ ...prev, ...settings }));
  };

  const navigateToService = (serviceId: string) => {
    const found = SERVICES_DATA.find(s => s.id === serviceId);
    if (found) {
      setSelectedService(found);
      setActiveView('service_details');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const startApplication = (service: ServiceItem) => {
    setSelectedService(service);
    setActiveView('application_form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addNewApplication = (newApp: ApplicationRecord) => {
    setApplications(prev => [newApp, ...prev]);
    // Also create a notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: `Application Submitted: ${newApp.serviceName}`,
      titleMr: `अर्ज सादर झाला: ${newApp.serviceNameMr}`,
      message: `Your application (${newApp.id}) is received and under desk scrutiny.`,
      messageMr: `तुमचा अर्ज (${newApp.id}) प्राप्त झाला असून तपासणी सुरू आहे.`,
      type: 'success',
      timestamp: 'Just now',
      read: false,
      applicationId: newApp.id
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const resolveActionRequired = (appId: string) => {
    setApplications(prev => prev.map(app => {
      if (app.id === appId) {
        return {
          ...app,
          status: 'officer_review',
          health: 'on_track',
          progressPercentage: 70,
          actionNote: undefined,
          actionNoteMr: undefined,
          timeline: [
            ...app.timeline,
            {
              stage: 'Document Clarification Resubmitted',
              stageMr: 'सुधारित कागदपत्रे सादर केली',
              status: 'completed',
              date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
              remarks: 'Applicant uploaded verified grandfather 1967 lineage extract.',
              remarksMr: 'अर्जदाराने १९६७ चा जुना दाखला पुन्हा अपलोड केला.'
            }
          ]
        };
      }
      return app;
    }));
  };

  const addWalletDocument = (doc: WalletDocument) => {
    setDocuments(prev => [doc, ...prev]);
  };

  const markNotificationAsRead = (notifId: string) => {
    setNotifications(prev => prev.map(n => n.id === notifId ? { ...n, read: true } : n));
  };

  const trackApplicationById = (id: string): boolean => {
    const cleanId = id.trim().toUpperCase();
    const found = applications.find(a => a.id.toUpperCase() === cleanId || a.receiptNumber.toUpperCase() === cleanId);
    if (found) {
      setActiveTrackedApp(found);
      setTrackedApplicationId(found.id);
      setActiveView('track_application');
      return true;
    }
    // If not found in mock list, generate a realistic active track record for user experience
    const fallbackApp: ApplicationRecord = {
      id: cleanId.startsWith('AS') || cleanId.startsWith('MH') ? cleanId : `AS${cleanId}`,
      serviceId: 'income-certificate',
      serviceName: 'Income Certificate',
      serviceNameMr: 'उत्पन्नाचा दाखला',
      category: 'certificates',
      appliedDate: '26 Aug 2026',
      expectedDate: '01 Sep 2026',
      status: 'officer_review',
      health: 'on_track',
      progressPercentage: 60,
      applicantName: user.name,
      applicantAadhaarMasked: user.aadhaarMasked,
      amountPaid: 33.60,
      receiptNumber: `MH-RCP-${cleanId}`,
      formData: {
        annualIncome: '₹1,50,000',
        purpose: 'Education & General Scheme'
      },
      timeline: [
        { stage: 'Application Submitted', stageMr: 'अर्ज सादर केला', status: 'completed', date: '26 Aug 2026' },
        { stage: 'Documents Verified Online', stageMr: 'कागदपत्रे तपासली', status: 'completed', date: '28 Aug 2026' },
        { stage: 'Tehsildar Desk Scrutiny', stageMr: 'तहसीलदार तपासणी', status: 'current', date: '30 Aug 2026' },
        { stage: 'Digital Signature & Approval', stageMr: 'डिजिटल स्वाक्षरी', status: 'pending' },
        { stage: 'Certificate Ready', stageMr: 'दाखला तयार', status: 'pending' }
      ]
    };
    setActiveTrackedApp(fallbackApp);
    setTrackedApplicationId(fallbackApp.id);
    setActiveView('track_application');
    return true;
  };

  const readTextAloud = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'mr' ? 'mr-IN' : 'en-IN';
    utterance.rate = 0.95;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const stopReadingAloud = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const toggleDeviceMode = () => {
    setDeviceMode(prev => prev === 'desktop' ? 'mobile' : 'desktop');
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t,
        activeView,
        setActiveView,
        selectedService,
        setSelectedService,
        navigateToService,
        startApplication,
        user,
        userArchetype,
        setUserArchetype,
        applications,
        certificates,
        documents,
        notifications,
        addNewApplication,
        resolveActionRequired,
        addWalletDocument,
        markNotificationAsRead,
        trackedApplicationId,
        setTrackedApplicationId,
        activeTrackedApp,
        trackApplicationById,
        isVoiceSearchOpen,
        setIsVoiceSearchOpen,
        isAccessibilityOpen,
        setIsAccessibilityOpen,
        isUxCaseStudyOpen,
        setIsUxCaseStudyOpen,
        viewingCertificate,
        setViewingCertificate,
        accessibility,
        updateAccessibility,
        readTextAloud,
        stopReadingAloud,
        isSpeaking,
        deviceMode,
        setDeviceMode,
        toggleDeviceMode
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
